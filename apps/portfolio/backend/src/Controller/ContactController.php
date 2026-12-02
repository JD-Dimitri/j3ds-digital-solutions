<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Constraints as Assert;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api', name: 'api_contact_')]
class ContactController extends AbstractController
{
    #[Route('/contact', name: 'send', methods: ['POST'])]
    public function send(
        Request $request,
        MailerInterface $mailer,
        ValidatorInterface $validator,
    ): JsonResponse {
        $data = json_decode($request->getContent(), true) ?? [];

        // Validate required fields
        $constraints = new Assert\Collection([
            'name'    => [new Assert\NotBlank(), new Assert\Length(['max' => 100])],
            'email'   => [new Assert\NotBlank(), new Assert\Email()],
            'subject' => [new Assert\NotBlank(), new Assert\Length(['max' => 200])],
            'message' => [new Assert\NotBlank(), new Assert\Length(['min' => 10, 'max' => 5000])],
            'phone'   => new Assert\Optional([new Assert\Length(['max' => 30])]),
            'budget'  => new Assert\Optional([new Assert\Length(['max' => 50])]),
            'website' => new Assert\Optional([new Assert\Type('string')]), // piège anti-spam
        ]);

        // Champ « website » invisible : rempli seulement par un robot. On répond OK sans rien envoyer.
        if (!empty($data['website'])) {
            return $this->json(['message' => 'Message envoyé avec succès'], Response::HTTP_OK);
        }

        $errors = $validator->validate($data, $constraints);
        if (count($errors) > 0) {
            $messages = [];
            foreach ($errors as $error) {
                $messages[] = $error->getPropertyPath() . ' : ' . $error->getMessage();
            }
            return $this->json(['message' => 'Données invalides', 'errors' => $messages], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $name    = htmlspecialchars($data['name']);
        $email   = $data['email'];
        $subject = htmlspecialchars($data['subject']);
        $message = htmlspecialchars($data['message']);
        $phone   = htmlspecialchars($data['phone'] ?? 'Non renseigné');
        $budget  = htmlspecialchars($data['budget'] ?? 'Non renseigné');

        $adminEmail = $this->getParameter('app.admin_email');

        // Email to admin
        $adminMail = (new Email())
            ->from("noreply@j3ds.fr")
            ->to($adminEmail)
            ->replyTo($email)
            ->subject("[J3DS Contact] {$subject}")
            ->html($this->buildAdminEmailHtml($name, $email, $phone, $subject, $budget, $message));

        // Confirmation email to sender
        $confirmMail = (new Email())
            ->from("noreply@j3ds.fr")
            ->to($email)
            ->subject("J3DS Digital Solutions — Votre message a bien été reçu")
            ->html($this->buildConfirmEmailHtml($name, $subject));

        try {
            $mailer->send($adminMail);
            $mailer->send($confirmMail);
        } catch (\Exception $e) {
            // Log but don't expose internal error
            return $this->json(['message' => 'Erreur lors de l\'envoi. Veuillez réessayer.'], Response::HTTP_INTERNAL_SERVER_ERROR);
        }

        return $this->json(['message' => 'Message envoyé avec succès'], Response::HTTP_OK);
    }

    private function buildAdminEmailHtml(string $name, string $email, string $phone, string $subject, string $budget, string $message): string
    {
        return <<<HTML
        <!DOCTYPE html><html><head><meta charset="UTF-8"></head>
        <body style="font-family:Inter,sans-serif;background:#080E1A;color:#EEF2F8;padding:32px;margin:0">
          <div style="max-width:600px;margin:0 auto;background:#101C30;border:1px solid rgba(201,168,76,0.2);border-radius:16px;overflow:hidden">
            <div style="padding:24px 32px;background:linear-gradient(135deg,#0C1525,#152035);border-bottom:1px solid rgba(201,168,76,0.15)">
              <h1 style="margin:0;font-size:20px;color:#C9A84C;font-weight:900">J3DS Digital Solutions</h1>
              <p style="margin:4px 0 0;font-size:13px;color:#8A9BB8">Nouveau message de contact</p>
            </div>
            <div style="padding:32px">
              <table style="width:100%;border-collapse:collapse">
                {$this->row('Nom', $name)}
                {$this->row('Email', "<a href='mailto:{$email}' style='color:#C9A84C'>{$email}</a>")}
                {$this->row('Téléphone', $phone)}
                {$this->row('Sujet', $subject)}
                {$this->row('Budget', $budget)}
              </table>
              <div style="margin-top:24px;padding:20px;background:rgba(8,14,26,0.5);border-radius:12px;border:1px solid rgba(201,168,76,0.1)">
                <p style="margin:0 0 8px;font-size:12px;color:#8A9BB8;text-transform:uppercase;letter-spacing:0.1em">Message</p>
                <p style="margin:0;line-height:1.7;white-space:pre-wrap;color:#B8C5D6">{$message}</p>
              </div>
            </div>
            <div style="padding:16px 32px;border-top:1px solid rgba(201,168,76,0.1);text-align:center">
              <p style="margin:0;font-size:11px;color:rgba(138,155,184,0.4)">J3DS Digital Solutions — contact@j3ds.fr</p>
            </div>
          </div>
        </body></html>
        HTML;
    }

    private function row(string $label, string $value): string
    {
        return "<tr>
          <td style='padding:8px 0;font-size:12px;color:#8A9BB8;width:120px;vertical-align:top'>{$label}</td>
          <td style='padding:8px 0;font-size:14px;color:#EEF2F8;font-weight:600'>{$value}</td>
        </tr>";
    }

    private function buildConfirmEmailHtml(string $name, string $subject): string
    {
        return <<<HTML
        <!DOCTYPE html><html><head><meta charset="UTF-8"></head>
        <body style="font-family:Inter,sans-serif;background:#080E1A;color:#EEF2F8;padding:32px;margin:0">
          <div style="max-width:600px;margin:0 auto;background:#101C30;border:1px solid rgba(201,168,76,0.2);border-radius:16px;overflow:hidden">
            <div style="padding:24px 32px;background:linear-gradient(135deg,#0C1525,#152035);border-bottom:1px solid rgba(201,168,76,0.15)">
              <h1 style="margin:0;font-size:20px;color:#C9A84C;font-weight:900">J3DS Digital Solutions</h1>
              <p style="margin:4px 0 0;font-size:13px;color:#8A9BB8">Crafting Digital Excellence</p>
            </div>
            <div style="padding:32px">
              <h2 style="margin:0 0 16px;color:#EEF2F8;font-size:18px">Bonjour {$name},</h2>
              <p style="margin:0 0 16px;color:#8A9BB8;line-height:1.7">
                Nous avons bien reçu votre message concernant <strong style="color:#EEF2F8">« {$subject} »</strong>.
              </p>
              <p style="margin:0 0 24px;color:#8A9BB8;line-height:1.7">
                Notre équipe vous répondra dans les <strong style="color:#C9A84C">24 heures ouvrées</strong>.
              </p>
              <div style="padding:20px;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);border-radius:12px">
                <p style="margin:0;font-size:13px;color:#8A9BB8">Une question urgente ?</p>
                <a href="mailto:contact@j3ds.fr" style="color:#C9A84C;font-weight:600;font-size:14px">contact@j3ds.fr</a>
              </div>
            </div>
            <div style="padding:16px 32px;border-top:1px solid rgba(201,168,76,0.1);text-align:center">
              <p style="margin:0;font-size:11px;color:rgba(138,155,184,0.4)">© J3DS Digital Solutions — La Réunion · Paris</p>
            </div>
          </div>
        </body></html>
        HTML;
    }
}
