import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CubeInterior from '../components/cube/CubeInterior'

/**
 * Page dédiée à l'expérience 3D immersive.
 * Accessible via : j3ds.fr/cube (depuis la gateway)
 * ou via le bouton "Entrer dans l'Univers 3D" du portfolio standard.
 */
export default function CubeExperience() {
  const navigate = useNavigate()
  const [cubeOpen, setCubeOpen] = useState(true)

  const handleClose = () => {
    setCubeOpen(false)
    // Retour à la gateway après fermeture
    setTimeout(() => navigate('/'), 600)
  }

  return (
    <CubeInterior isOpen={cubeOpen} onClose={handleClose} />
  )
}
