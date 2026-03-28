import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom' // 👈 ajouter Link
import api from '../services/api'
import './Login.css'

export default function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await api.post('/auth/login', form)
      const token = response.data.token
      localStorage.setItem('token', token)
      alert('Connexion réussie')
      navigate('/dashboard')
    } catch (error) {
      console.error('❌ Erreur connexion :', error.response?.data)
      alert('Erreur : identifiants incorrects')
    }
  }

  return (
    <form className="login-container login-form" onSubmit={handleSubmit}>
      <h2>Connexion</h2>

      <label htmlFor="email">Adresse email</label>
      <input
        name="email"
        type="email"
        placeholder="Email"
        onChange={handleChange}
        required
      />

      <label htmlFor="password">Mot de passe</label>
      <input
        name="password"
        type="password"
        placeholder="Mot de passe"
        onChange={handleChange}
        required
      />

      <button type="submit">Se connecter</button>


      <p className="register-link">
        Pas de compte ? <Link to="/register">Créer un compte</Link>
      </p>
    </form>
  )
}