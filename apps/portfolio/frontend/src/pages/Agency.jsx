import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import api from '../services/api'

/*
 * J3DS Agency AI — abonnement de visibilité locale.
 * Le parcours (accroche, démonstration, produit, comparatif, tarifs, premier mois, FAQ, appel final)
 * suit le cahier des charges ; mise en page, textes et identité propres à J3DS (écriture « luxe » :
 * titres Cormorant, filets dorés, chiffres romains). Les styles .lux sont dans index.css.
 * Essai : 1 mois (validé par Dimitri le 19/12/2026).
 * À valider : prix et volumes, nom de l'assistante, adresse du siège (domiciliation en cours).
 */

const ASSISTANT = 'Jade'      // nom proposé, à valider
const TRIAL = '1 mois'
const HQ_ADDRESS = ''         // adresse du siège à renseigner après la domiciliation

const muted = { color: 'var(--slate)' }
const soft = { color: 'var(--slate-light)' }
const strong = { color: 'var(--white)' }
const hair = { borderColor: 'rgb(var(--gold-rgb) / 0.18)' }
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
}

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

function Head({ eyebrow, title, lead, center }) {
  return (
    <motion.div {...reveal} className={`mb-14 ${center ? 'text-center mx-auto' : ''} max-w-3xl`}>
      <p className="eyebrow">{eyebrow}</p>
      <div className={`rule w-24 my-5 ${center ? 'mx-auto' : ''}`} />
      <h2 className="text-4xl md:text-6xl leading-[1.02]" style={strong}>{title}</h2>
      {lead && <p className="mt-5 text-lg leading-relaxed" style={soft}>{lead}</p>}
    </motion.div>
  )
}

function Ctas({ center, note }) {
  return (
    <div className={`flex flex-col gap-3 ${center ? 'items-center' : ''}`}>
      <div className={`flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
        <button onClick={() => go('formules')} className="btn-lux">Commencer l’essai <span aria-hidden>→</span></button>
        <button onClick={() => go('projet')} className="btn-line">Parler à un conseiller</button>
      </div>
      {note && <p className="text-xs tracking-wide" style={muted}>{note}</p>}
    </div>
  )
}

/* ── I. ACCROCHE ─────────────────────────────────────────── */
const ledger = [
  ['02', 'Article publié', '« Panne de courant : que vérifier avant d’appeler ? »', 'Publié'],
  ['05', 'Fiche Google', 'Photo de chantier et actualité', 'Publié'],
  ['09', 'Avis 2 ★', 'Réponse rédigée, en attente de votre accord', 'À valider'],
  ['14', 'Instagram', 'Avant / après d’une rénovation', 'Programmé'],
  ['30', 'Rapport', 'Appels, demandes, présence dans les IA', 'Envoyé le 1er'],
]

function Hero() {
  return (
    <section className="relative max-w-6xl mx-auto px-6 pt-36 pb-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
      <motion.div {...reveal}>
        <p className="eyebrow">J3DS Agency AI · Visibilité locale</p>
        <div className="rule w-24 my-6" />
        <h1 className="text-5xl md:text-7xl leading-[0.98]" style={strong}>
          Votre réputation locale,<br /><em className="gradient-text not-italic">tenue avec soin.</em>
        </h1>
        <p className="mt-7 text-lg leading-relaxed max-w-xl" style={soft}>
          Site, fiche Google, réseaux sociaux, avis et présence dans les assistants IA : {ASSISTANT}, l’assistante
          de J3DS, les entretient chaque mois. Un conseiller veille sur chaque publication, et la décision finale vous revient.
        </p>
        <div className="mt-10"><Ctas /></div>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 pt-6 border-t" style={hair}>
          {[[TRIAL, 'offert'], ['79 €', 'HT / mois, ensuite'], ['0', 'engagement']].map(([a, b]) => (
            <div key={b}><p className="serif text-3xl" style={{ color: 'var(--gold)' }}>{a}</p><p className="text-xs uppercase tracking-[0.2em]" style={muted}>{b}</p></div>
          ))}
        </div>
      </motion.div>

      <motion.div {...reveal} className="frame p-8">
        <div className="flex items-baseline justify-between">
          <p className="eyebrow">Le carnet du mois</p>
          <p className="serif text-lg italic" style={muted}>Janvier</p>
        </div>
        <p className="serif text-3xl mt-3" style={strong}>Électricité Moreau, Lyon 7<sup>e</sup></p>
        <ul className="mt-6">
          {ledger.map(([d, t, s, st]) => (
            <li key={d} className="grid grid-cols-[38px_1fr_auto] gap-4 py-3.5 border-t items-baseline" style={hair}>
              <span className="serif text-2xl" style={{ color: 'var(--gold)' }}>{d}</span>
              <span className="text-sm"><b style={strong}>{t}</b><small className="block" style={muted}>{s}</small></span>
              <span className="text-[10px] uppercase tracking-[0.18em] whitespace-nowrap" style={{ color: st === 'À valider' ? 'var(--gold)' : 'var(--slate)' }}>{st}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[11px] italic" style={muted}>Exemple fictif · tenu par {ASSISTANT}, relu par votre conseiller J3DS.</p>
      </motion.div>
    </section>
  )
}

/* ── II. DÉMONSTRATION ───────────────────────────────────── */
const demoSteps = [
  { t: 'Votre métier', d: 'Un mot suffit pour commencer.', type: 'Électricien' },
  { t: 'Votre ville', d: 'Et les communes où vous intervenez.', type: 'Lyon 7e' },
  { t: 'Votre site', d: 'Rédigé, mis en page, mis en ligne.', site: true },
  { t: 'Vos avis', d: `${ASSISTANT} propose, vous approuvez.`, review: true },
]

function Typing({ text }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    setN(0)
    const id = setInterval(() => setN(v => (v >= text.length ? v : v + 1)), 95)
    return () => clearInterval(id)
  }, [text])
  return <>{text.slice(0, n)}<span className="inline-block w-px h-10 align-middle ml-1 animate-pulse" style={{ background: 'var(--gold)' }} /></>
}

function Demo() {
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(true)
  useEffect(() => {
    if (!play) return
    const id = setTimeout(() => setI(v => (v + 1) % demoSteps.length), 3800)
    return () => clearTimeout(id)
  }, [i, play])
  const s = demoSteps[i]

  return (
    <section className="py-28 border-y" style={{ background: 'var(--navy-mid)', ...hair }}>
      <div className="max-w-6xl mx-auto px-6">
        <Head eyebrow="Démonstration" title="Une minute, et tout est en place." />
        <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-10 items-stretch">
          <ol>
            {demoSteps.map((d, k) => (
              <li key={d.t}>
                <button onClick={() => { setI(k); setPlay(false) }} className="w-full text-left grid grid-cols-[44px_1fr] gap-4 py-5 border-t transition" style={{ ...hair, opacity: k === i ? 1 : 0.5 }}>
                  <span className="serif text-3xl" style={{ color: 'var(--gold)' }}>{ROMAN[k]}</span>
                  <span><b className="serif text-2xl block" style={strong}>{d.t}</b><span className="text-sm" style={muted}>{d.d}</span>
                    {k === i && play && <motion.span key={`bar${i}`} className="block h-px mt-3" style={{ background: 'var(--gold)' }} initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 3.8, ease: 'linear' }} />}
                  </span>
                </button>
              </li>
            ))}
            <li className="border-t pt-4" style={hair}>
              <button onClick={() => setPlay(p => !p)} className="text-[11px] uppercase tracking-[0.25em]" style={muted}>{play ? '❚❚ Pause' : '▶ Lecture'}</button>
            </li>
          </ol>

          <div className="frame min-h-[380px] grid place-items-center p-8 overflow-hidden"
            style={{ background: 'radial-gradient(ellipse at 50% 120%, rgb(var(--gold-rgb) / 0.28), transparent 62%), var(--navy)' }}>
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-lg">
                {s.type && (
                  <div className="border-b pb-4 text-center" style={{ borderColor: 'var(--gold)' }}>
                    <p className="eyebrow mb-4">{s.t}</p>
                    <p className="serif text-5xl md:text-6xl" style={strong}><Typing text={s.type} /></p>
                  </div>
                )}
                {s.site && (
                  <div className="border" style={hair}>
                    <div className="flex items-center justify-between px-4 py-2 border-b text-[11px] tracking-wide" style={{ ...hair, ...muted }}>
                      <span>electricite-moreau.fr</span><span className="text-emerald-400">● en ligne</span>
                    </div>
                    <div className="p-6">
                      <p className="eyebrow">Électricien · Lyon 7e</p>
                      <p className="serif text-3xl mt-2" style={strong}>Dépannage et rénovation électrique</p>
                      <div className="mt-5 flex gap-3"><span className="h-8 w-28" style={{ background: 'var(--gold)' }} /><span className="h-8 w-28 border" style={hair} /></div>
                    </div>
                  </div>
                )}
                {s.review && (
                  <div>
                    <p className="text-sm" style={muted}>Karim L. · <span style={{ color: 'var(--gold)' }}>★★★★★</span></p>
                    <p className="serif text-2xl italic mt-1" style={strong}>« Intervention rapide et soignée. »</p>
                    <div className="mt-5 pl-5 border-l" style={{ borderColor: 'var(--gold)' }}>
                      <p className="text-[11px] uppercase tracking-[0.2em]" style={muted}>Réponse proposée par {ASSISTANT}</p>
                      <p className="mt-1" style={strong}>Merci Karim, ce fut un plaisir. À votre disposition pour la suite.</p>
                    </div>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-emerald-400">✓ Publiée après votre accord</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-4 text-xs italic" style={muted}>Démonstration animée, exemple fictif. Une vidéo J3DS pourra la remplacer.</p>
      </div>
    </section>
  )
}

/* ── III. LE SERVICE ─────────────────────────────────────── */
const services = [
  { k: 'Votre site', title: 'Un site qui vous représente',
    p: 'Une page pour chaque prestation et chaque commune desservie, rédigée pour être trouvée et pour rassurer.',
    pts: ['Mis en ligne dès la première semaine', 'Nom de domaine et hébergement compris', 'Appel et demande de devis sur chaque page'],
    note: 'Vous demandez une page « rénovation » : elle est prête, vous la relisez, elle part.' },
  { k: 'Google et les IA', title: 'Cité là où l’on vous cherche',
    p: `Chaque mois, ${ASSISTANT} interroge Google, ChatGPT et Gemini comme le feraient vos clients, puis comble ce qui manque.`,
    pts: ['Questions suivies chaque mois', 'Un contenu publié là où vous êtes absent', 'Un rapport lisible, sans jargon'],
    note: 'ChatGPT ne mentionne pas vos zones d’intervention : une page est ajoutée cette semaine.' },
  { k: 'Réseaux sociaux', title: 'Une présence régulière, sans effort',
    p: 'Instagram, Facebook et TikTok restent actifs, avec des visuels à vos couleurs.',
    pts: ['Publications préparées et programmées', 'Charte graphique respectée', 'Relecture possible, jamais obligatoire'],
    note: 'Les publications du mois vous attendent, à approuver d’un geste.' },
  { k: 'Fiche Google et avis', title: 'Une fiche vivante, des avis tous répondus',
    p: 'Actualités, photos et réponses aux avis : votre fiche montre une entreprise présente.',
    pts: ['Publications régulières', 'Une réponse à chaque avis', 'Avis négatifs : rien ne part sans votre accord'],
    note: 'Un avis à 2 ★ : une réponse posée et professionnelle est prête, à vous de décider.' },
]

function Service() {
  const [t, setT] = useState(0)
  const cur = services[t]
  return (
    <section id="produit" className="max-w-6xl mx-auto px-6 py-28">
      <Head eyebrow="Le service" title="Partout où vos clients vous cherchent." lead="Un seul abonnement réunit votre site, votre fiche Google, vos réseaux et votre présence dans les assistants IA." />
      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
        <div role="tablist" aria-orientation="vertical">
          {services.map((x, k) => (
            <button key={x.k} role="tab" aria-selected={t === k} onClick={() => setT(k)}
              className="w-full flex items-baseline gap-5 py-5 border-t text-left transition" style={hair}>
              <span className="serif text-xl w-8" style={{ color: 'var(--gold)' }}>{ROMAN[k]}</span>
              <span className="serif text-2xl md:text-3xl transition" style={{ color: t === k ? 'var(--white)' : 'var(--slate)' }}>{x.k}</span>
              {t === k && <span className="ml-auto" style={{ color: 'var(--gold)' }}>—</span>}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={t} role="tabpanel" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} className="frame p-8 md:p-10">
            <h3 className="text-3xl md:text-4xl" style={strong}>{cur.title}</h3>
            <p className="mt-4 leading-relaxed" style={soft}>{cur.p}</p>
            <ul className="mt-6">
              {cur.pts.map(x => <li key={x} className="flex gap-4 py-3 border-t text-sm" style={{ ...hair, ...strong }}><span style={{ color: 'var(--gold)' }}>◆</span>{x}</li>)}
            </ul>
            <blockquote className="mt-8 pl-5 border-l serif text-xl italic" style={{ borderColor: 'var(--gold)', ...soft }}>
              {cur.note}
              <footer className="not-italic font-sans text-[11px] uppercase tracking-[0.2em] mt-2" style={muted}>— {ASSISTANT}</footer>
            </blockquote>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-14"><Ctas note={`${TRIAL} offert, sans engagement`} /></div>
    </section>
  )
}

/* ── IV. COMPARATIF ──────────────────────────────────────── */
const compareRows = [
  ['Engagement', 'Souvent plusieurs années', 'Aucun, résiliation en un clic'],
  ['Prix', 'Sur devis, après rendez-vous', 'Affiché ici, sans frais de mise en route'],
  ['Interlocuteur', 'Un prestataire par canal', `${ASSISTANT} et un conseiller J3DS attitré`],
  ['Propriété du site', 'Parfois conservée par l’agence', 'À vous, contenus exportables'],
  ['Suivi', 'Un rapport de temps à autre', 'Chaque page, publication et demande, en continu'],
  ['Assistants IA', 'Rarement pris en compte', 'Suivis et travaillés chaque mois'],
]

function Compare() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-28 border-t" style={hair}>
      <Head eyebrow="La différence" title="La liberté, plutôt que le contrat." lead="Beaucoup d’entreprises paient une agence chaque mois pour un site qu’elles ne peuvent ni quitter ni récupérer. Voici ce que nous faisons autrement." />
      <div className="frame overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="text-left">
              <th className="p-5 w-1/4" />
              <th className="p-5 font-normal eyebrow" style={{ color: 'var(--slate)' }}>Agence traditionnelle</th>
              <th className="p-5 font-normal eyebrow">J3DS Agency AI</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map(([k, a, b]) => (
              <tr key={k} className="border-t" style={hair}>
                <td className="p-5 serif text-xl" style={strong}>{k}</td>
                <td className="p-5" style={muted}>{a}</td>
                <td className="p-5" style={strong}><span className="mr-2" style={{ color: 'var(--gold)' }}>◆</span>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/* ── V. FORMULES ─────────────────────────────────────────── */
const plans = [
  { n: 'Départ', lead: 'L’essentiel pour exister près de chez vous.', m: 79, y: 790,
    f: ['Site complet, hébergé, domaine compris', '2 articles par mois', '4 publications Google par mois', '8 publications réseaux par mois', 'Réponse à chaque avis', '5 questions IA suivies', 'Conseiller par e-mail'] },
  { n: 'Essor', lead: 'Le rythme d’une entreprise qui grandit.', m: 129, y: 1290, rec: true,
    f: ['Tout Départ, et :', '6 articles par mois', '8 publications Google par mois', '20 publications réseaux par mois', '15 questions IA suivies', 'Conseiller par e-mail et téléphone', 'Une campagne saisonnière par an'] },
  { n: 'Pilote', lead: 'Le service complet, au rythme le plus soutenu.', m: 199, y: 1990,
    f: ['Tout Essor, et :', '10 articles par mois', '12 publications Google par mois', '30 publications réseaux par mois', '30 questions IA suivies', 'Conseiller dédié, visio trimestrielle', 'Quatre campagnes saisonnières par an'] },
]

function Pricing() {
  const [annual, setAnnual] = useState(false)
  return (
    <section id="formules" className="max-w-6xl mx-auto px-6 py-28 border-t" style={hair}>
      <Head center eyebrow="Les formules" title="Des prix affichés, en toute transparence." lead="Les mêmes services dans chaque formule ; seul le volume change. Aucuns frais de mise en route." />
      <div className="flex justify-center mb-12">
        <div role="group" aria-label="Période" className="inline-flex border" style={hair}>
          {[['Mensuel', false], ['Annuel · deux mois offerts', true]].map(([l, v]) => (
            <button key={l} type="button" aria-pressed={annual === v} onClick={() => setAnnual(v)}
              className="px-6 py-3 text-[11px] uppercase tracking-[0.22em] font-semibold transition"
              style={annual === v ? { background: 'var(--gold)', color: 'var(--on-gold)' } : muted}>{l}</button>
          ))}
        </div>
      </div>
      <div className="grid lg:grid-cols-3 border" style={hair}>
        {plans.map((p, k) => (
          <div key={p.n} className={`relative p-9 flex flex-col ${k ? 'lg:border-l border-t lg:border-t-0' : ''}`}
            style={{ ...hair, background: p.rec ? 'var(--navy-surface)' : 'transparent' }}>
            {p.rec && <span className="absolute top-0 inset-x-0 h-0.5" style={{ background: 'var(--gold)' }} />}
            <p className="eyebrow">{p.rec ? 'Recommandée' : `Formule ${ROMAN[k]}`}</p>
            <h3 className="text-4xl mt-3" style={strong}>{p.n}</h3>
            <p className="text-sm mt-2 italic serif text-lg" style={muted}>{p.lead}</p>
            <p className="mt-8 serif text-6xl" style={{ color: 'var(--gold)' }}>
              {(annual ? p.y : p.m).toLocaleString('fr-FR')}<span className="text-xl"> €</span>
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] mt-1" style={muted}>HT / {annual ? 'an' : 'mois'} · sans engagement</p>
            <ul className="mt-8 flex-1">
              {p.f.map((x, j) => (
                <li key={x} className="py-2.5 border-t text-sm flex gap-3" style={{ ...hair, ...(j === 0 && x.endsWith(':') ? { color: 'var(--gold)' } : soft) }}>
                  {!x.endsWith(':') && <span style={{ color: 'var(--gold)' }}>◆</span>}{x}
                </li>
              ))}
            </ul>
            <button onClick={() => go('projet')} className={`mt-8 justify-center ${p.rec ? 'btn-lux' : 'btn-line'}`}>Choisir {p.n}</button>
          </div>
        ))}
      </div>
      <p className="text-xs mt-5 text-center italic" style={muted}>Prix et volumes proposés dans le cahier des charges, à valider avant publication.</p>
    </section>
  )
}

/* ── VI. LE PREMIER MOIS ─────────────────────────────────── */
const month = [
  ['Jour 1', 'Votre site est en ligne', 'Vous indiquez métier, ville et prestations. Un e-mail confirme la date de fin d’essai.'],
  ['Jours 2 à 10', 'Tout se met en mouvement', 'Premières pages et publications programmées. Fiche Google et réseaux reliés en quelques clics.'],
  ['Jour 27', 'Nous vous prévenons', 'Un rappel vous est envoyé trois jours avant le premier prélèvement. Aucune surprise.'],
  ['Jour 30', 'Vous décidez', 'Vous poursuivez avec la formule choisie, ou vous arrêtez : rien à payer.'],
]

function FirstMonth() {
  return (
    <section className="py-28 border-y" style={{ background: 'var(--navy-mid)', ...hair }}>
      <div className="max-w-6xl mx-auto px-6">
        <Head center eyebrow="Le premier mois" title="Trente jours pour juger sur pièces." lead="Aucun prélèvement aujourd’hui. Voici ce qui se passe entre votre inscription et votre décision." />
        <div className="relative grid md:grid-cols-4 gap-10 md:gap-6">
          <div className="hidden md:block absolute top-[30px] left-[12%] right-[12%] rule" />
          {month.map(([d, t, p], k) => (
            <motion.div key={d} {...reveal} transition={{ ...reveal.transition, delay: k * 0.08 }} className="relative text-center">
              <span className="relative mx-auto w-[60px] h-[60px] grid place-items-center serif text-2xl border"
                style={{ background: 'var(--navy-mid)', borderColor: 'var(--gold)', color: 'var(--gold)', transform: 'rotate(45deg)' }}>
                <span style={{ transform: 'rotate(-45deg)' }}>{ROMAN[k]}</span>
              </span>
              <p className="mt-8 text-[11px] uppercase tracking-[0.25em]" style={{ color: 'var(--gold)' }}>{d}</p>
              <p className="serif text-2xl mt-2" style={strong}>{t}</p>
              <p className="text-sm mt-2 leading-relaxed" style={soft}>{p}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-16"><Ctas center /></div>
      </div>
    </section>
  )
}

/* ── VII. J3DS PROJETS + FORMULAIRE ──────────────────────── */
const categories = [
  ['Sites et e-commerce', 'Vitrine sur mesure, boutique, refonte, reprise.', 'Forfait'],
  ['Applications', 'Outil métier, espace client, réservation, mobile.', 'Par lots'],
  ['Automatisations et agents IA', 'Devis, relances, tri des e-mails, assistant interne.', 'Devis + maintenance'],
  ['Données', 'Suivi d’activité, indicateurs, rapports.', 'Forfait'],
  ['Accompagnement', 'Audit, formation à l’IA, conseil.', 'Jour ou forfait'],
]
const projectTypes = ['Abonnement J3DS AI', 'Site ou e-commerce', 'Application web ou mobile', 'Automatisation ou agent IA', 'Données et tableaux de bord', 'Accompagnement']
const budgets = ['Je ne sais pas encore', 'Moins de 1 500 € HT', '1 500 à 5 000 € HT', 'Plus de 5 000 € HT']

function Field({ label, children }) {
  return <label className="block"><span className="block text-[11px] uppercase tracking-[0.2em] mb-2" style={muted}>{label}</span>{children}</label>
}

function ProjectForm() {
  const empty = { name: '', email: '', phone: '', type: projectTypes[0], goal: '', delay: '', budget: budgets[0], website: '' }
  const [f, setF] = useState(empty)
  const [sending, setSending] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setSending(true)
    try {
      await api.post('/api/contact', {
        name: f.name, email: f.email, phone: f.phone || undefined, budget: f.budget,
        subject: `[J3DS Agency AI] ${f.type}`,
        message: `Objectif : ${f.goal}\nDélai souhaité : ${f.delay || 'non précisé'}`,
        website: f.website,
      })
      toast.success('Demande envoyée. Un conseiller vous recontacte pour l’échange de cadrage.')
      setF(empty)
    } catch {
      toast.error('Erreur d’envoi. Réessayez ou écrivez à contact@j3ds.fr')
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={submit} className="frame grid gap-5 p-8 md:p-10">
      <p className="serif text-3xl" style={strong}>Décrivez votre projet</p>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Nom"><input className="input-field" required maxLength={100} value={f.name} onChange={set('name')} /></Field>
        <Field label="Adresse e-mail"><input className="input-field" type="email" required value={f.email} onChange={set('email')} /></Field>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Type de projet"><select className="input-field" value={f.type} onChange={set('type')}>{projectTypes.map(t => <option key={t}>{t}</option>)}</select></Field>
        <Field label="Budget indicatif"><select className="input-field" value={f.budget} onChange={set('budget')}>{budgets.map(t => <option key={t}>{t}</option>)}</select></Field>
      </div>
      <Field label="Objectif"><textarea className="input-field" rows={4} required minLength={10} maxLength={4000} value={f.goal} onChange={set('goal')} /></Field>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Délai souhaité"><input className="input-field" value={f.delay} onChange={set('delay')} /></Field>
        <Field label="Téléphone (facultatif)"><input className="input-field" type="tel" maxLength={30} value={f.phone} onChange={set('phone')} /></Field>
      </div>
      {/* Piège anti-robot : invisible pour les visiteurs */}
      <input type="text" name="website" value={f.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button className="btn-lux justify-self-start disabled:opacity-60" disabled={sending}>{sending ? 'Envoi…' : 'Envoyer ma demande →'}</button>
    </form>
  )
}

function Projects() {
  return (
    <section id="projet" className="max-w-6xl mx-auto px-6 py-28">
      <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-14">
        <div>
          <p className="eyebrow">J3DS Projets · sur devis</p>
          <div className="rule w-24 my-5" />
          <h2 className="text-4xl md:text-5xl leading-[1.02]" style={strong}>Un projet plus ambitieux ? Nous le bâtissons.</h2>
          <p className="mt-5 leading-relaxed" style={soft}>Échange de cadrage offert de trente minutes, puis une proposition chiffrée et découpée en lots.</p>
          <ul className="mt-8">
            {categories.map(([t, p, m]) => (
              <li key={t} className="py-4 border-t" style={hair}>
                <div className="flex justify-between gap-4 items-baseline"><b className="serif text-xl" style={strong}>{t}</b>
                  <span className="text-[10px] uppercase tracking-[0.2em] whitespace-nowrap" style={{ color: 'var(--gold)' }}>{m}</span></div>
                <p className="text-sm" style={muted}>{p}</p>
              </li>
            ))}
          </ul>
        </div>
        <ProjectForm />
      </div>
    </section>
  )
}

/* ── VIII. QUESTIONS ─────────────────────────────────────── */
const faq = [
  ['Pourquoi est-ce plus abordable qu’une agence ?', `${ASSISTANT} prend en charge la production répétitive. Le temps de l’équipe J3DS est consacré à la relecture et à vos échanges.`],
  ['Qu’est-ce qui distingue les trois formules ?', 'Les services sont identiques. Le volume de contenus et le niveau d’accompagnement augmentent d’une formule à l’autre.'],
  ['Sans engagement, vraiment ?', 'Oui. La résiliation se fait en ligne, en un clic, et le service reste actif jusqu’à la fin de la période payée.'],
  ['Je n’ai pas encore de site.', 'Il est créé dès l’inscription, à partir de votre métier, de votre ville et de vos prestations.'],
  ['J’ai déjà un site.', 'Votre conseiller étudie la reprise de vos contenus ou le raccordement de votre nom de domaine.'],
  ['Que signifie « présence dans les IA » ?', `Chaque mois, nous posons à ChatGPT, Gemini et à l’IA de Google les questions de vos clients. ${ASSISTANT} publie ce qui manque pour que vous soyez cité.`],
  ['Comment mesurer les résultats ?', 'Votre tableau de bord recense chaque appel, chaque demande et chaque clic, page par page. Nous ne promettons aucune position sur Google.'],
]

function Faq() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-28 border-t grid lg:grid-cols-[0.8fr_1.2fr] gap-14" style={hair}>
      <div>
        <p className="eyebrow">Questions</p>
        <div className="rule w-24 my-5" />
        <h2 className="text-4xl md:text-5xl leading-[1.02]" style={strong}>Avant de commencer.</h2>
        <p className="mt-5 mb-8" style={soft}>Une autre question ? Écrivez-nous : notre équipe, basée à Paris, vous répond personnellement.</p>
        <Ctas />
      </div>
      <div>
        {faq.map(([q, a], k) => (
          <details key={q} className="group border-t" style={hair}>
            <summary className="cursor-pointer list-none flex items-baseline gap-5 py-5">
              <span className="serif text-lg w-8" style={{ color: 'var(--gold)' }}>{ROMAN[k]}</span>
              <span className="serif text-xl md:text-2xl flex-1" style={strong}>{q}</span>
              <span className="text-xl transition group-open:rotate-45" style={{ color: 'var(--gold)' }}>+</span>
            </summary>
            <p className="pb-6 pl-[52px] text-sm leading-relaxed" style={soft}>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* ── IX. APPEL FINAL ─────────────────────────────────────── */
const trust = [
  [`${TRIAL} offert`, 'sans carte bancaire'],
  ['Sans engagement', 'résiliation à tout moment'],
  ['Paiement sécurisé', 'prestataire à préciser'],
  ['Équipe à Paris', HQ_ADDRESS || 'adresse du siège à venir'],
]

function FinalCta() {
  return (
    <section className="py-32 border-t" style={{ background: 'var(--navy-mid)', ...hair }}>
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="eyebrow">J3DS Agency AI</p>
        <div className="rule w-24 my-6 mx-auto" />
        <h2 className="text-4xl md:text-7xl leading-[1]" style={strong}>Vos clients vous cherchent.<br /><em className="gradient-text not-italic">Qu’ils vous trouvent.</em></h2>
        <p className="mt-6 mb-10 serif text-xl italic" style={soft}>Un mois pour en juger, sans rien payer.</p>
        <Ctas center note={`${TRIAL} offert · résiliation à tout moment`} />
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 border-t" style={hair}>
          {trust.map(([t, s], k) => (
            <div key={t} className={`py-8 px-4 ${k ? 'lg:border-l' : ''}`} style={hair}>
              <p className="serif text-2xl" style={strong}>{t}</p>
              <p className="text-[11px] uppercase tracking-[0.2em] mt-1" style={muted}>{s}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Agency() {
  return (
    <div className="lux relative overflow-hidden" style={{ background: 'var(--navy)' }}>
      <Hero />
      <Demo />
      <Service />
      <Compare />
      <Pricing />
      <FirstMonth />
      <Projects />
      <Faq />
      <FinalCta />
    </div>
  )
}
