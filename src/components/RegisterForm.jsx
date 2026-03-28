import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import './RegisterForm.css'

export default function RegisterForm() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await api.post('/auth/register', form)
      console.log('✅ Utilisateur inscrit :', response.data)
      alert('Inscription réussie')
      navigate('/login') // Redirige vers la page de connexion
    } catch (error) {
      console.error('❌ Erreur inscription :', error.response?.data)
      alert('Erreur : inscription échouée')
    }
  }

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>Inscription</h2>

      <div className="form-group">
        <label htmlFor="name">Nom complet</label>
        <input
          name="name"
          placeholder="Nom complet"
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Adresse e-mail</label>
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Mot de passe</label>
        <input
          name="password"
          type="password"
          placeholder="Mot de passe"
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" className="submit-btn">
        S'inscrire
      </button>
    </form>
  )
}
