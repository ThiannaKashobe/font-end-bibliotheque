import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Dashboard.css'

export default function Dashboard() {
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({
    title: '',
    category_id: '',
    user_id: '',
    isRead: false,
  })
  const [editingBookId, setEditingBookId] = useState(null)

  useEffect(() => {
    fetchBooks()
    fetchCategories()
    fetchUsers()
  }, [])

  const fetchBooks = async () => {
    const response = await axios.get('http://localhost:3333/books')
    setBooks(response.data)
  }

  const fetchCategories = async () => {
    const response = await axios.get('http://localhost:3333/categories')
    setCategories(response.data)
  }

  const fetchUsers = async () => {
    const response = await axios.get('http://localhost:3333/users')
    setUsers(response.data)
  }

  const handleChange = e => {
    const { name, value, type, checked } = e.target
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  const handleSubmit = async e => {
    e.preventDefault()
    
    // Préparation des données au format attendu par le backend
    const payload = {
      title: form.title,
      userId: form.user_id,
      categoryId: form.category_id,
      isRead: form.isRead,
    }

    if (editingBookId) {
      await axios.put(`http://localhost:3333/books/${editingBookId}`, payload)
    } else {
      await axios.post('http://localhost:3333/books', payload)
    }
    fetchBooks()
    resetForm()
  }

  const resetForm = () => {
    setForm({
      title: '',
      category_id: '',
      user_id: '',
      isRead: false,
    })
    setEditingBookId(null)
  }

  const startEdit = book => {
    setForm({
      title: book.title,
      category_id: book.category_id,
      user_id: book.user_id,
      isRead: book.isRead,
    })
    setEditingBookId(book.id)
  }

  const handleDelete = async id => {
    if (window.confirm('Supprimer ce livre ?')) {
      await axios.delete(`http://localhost:3333/books/${id}`)
      fetchBooks()
    }
  }

  return (
    <div className="dashboard-container">
      <h1>Ma Bibliothèque</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Titre :
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Utilisateur :
          <select
            name="user_id"
            value={form.user_id}
            onChange={handleChange}
            required
          >
            <option value="">-- Sélectionner un utilisateur --</option>
            {users.map(user => (
              <option key={user.id} value={user.id}>
                {user.name || `User ${user.id}`}
              </option>
            ))}
          </select>
        </label>
        <label>
          Catégorie :
          <select
            name="category_id"
            value={form.category_id}
            onChange={handleChange}
            required
          >
            <option value="">-- Sélectionner une catégorie --</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name || `Catégorie ${cat.id}`}
              </option>
            ))}
          </select>
        </label>
        <label>
          <input
            type="checkbox"
            name="isRead"
            checked={form.isRead}
            onChange={handleChange}
          />
          Livre déjà lu
        </label>
        <button type="submit">{editingBookId ? 'Mettre à jour' : 'Ajouter'}</button>
        {editingBookId && (
          <button type="button" onClick={resetForm}>
            Annuler
          </button>
        )}
      </form>

      <h2 className="section-title">Liste des livres</h2>
      <table>
        <thead>
          <tr>
            <th>Titre</th>
            <th>Utilisateur</th>
            <th>Catégorie</th>
            <th>Lu</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length === 0 && (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center' }}>
                Aucun livre trouvé
              </td>
            </tr>
          )}
          {books.map(book => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.user?.name || book.user?.id || 'N/A'}</td>
              <td>{book.category?.name || book.category?.id || 'N/A'}</td>
              <td>{book.isRead ? 'Oui' : 'Non'}</td>
              <td className="actions">
                <button onClick={() => startEdit(book)}>Modifier</button>
                <button onClick={() => handleDelete(book.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
