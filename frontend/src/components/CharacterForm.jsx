import { useState } from 'react'
import './CharacterForm.css'

function CharacterForm({ onCharacterAdded }) {
  const [formData, setFormData] = useState({
    swapiId: '',
    name: '',
    height: '',
    mass: '',
    hairColor: '',
    skinColor: '',
    eyeColor: '',
    birthYear: '',
    gender: ''
  })

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`${API_URL}/api/characters`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })
      if (response.ok) {
        setFormData({
          swapiId: '',
          name: '',
          height: '',
          mass: '',
          hairColor: '',
          skinColor: '',
          eyeColor: '',
          birthYear: '',
          gender: ''
        })
        onCharacterAdded()
        alert('Personaje guardado exitosamente')
      }
    } catch (error) {
      console.error('Error al guardar:', error)
    }
  }

  return (
    <form className="character-form" onSubmit={handleSubmit}>
      <h2>Agregar Nuevo Personaje</h2>
      <div className="form-group">
        <label>ID SWAPI</label>
        <input
          type="text"
          name="swapiId"
          value={formData.swapiId}
          onChange={handleChange}
          required
          placeholder="Ej: 1"
        />
      </div>
      <div className="form-group">
        <label>Nombre *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Ej: Luke Skywalker"
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Altura</label>
          <input
            type="text"
            name="height"
            value={formData.height}
            onChange={handleChange}
            placeholder="Ej: 172"
          />
        </div>
        <div className="form-group">
          <label>Peso</label>
          <input
            type="text"
            name="mass"
            value={formData.mass}
            onChange={handleChange}
            placeholder="Ej: 77"
          />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Color de Cabello</label>
          <input
            type="text"
            name="hairColor"
            value={formData.hairColor}
            onChange={handleChange}
            placeholder="Ej: Blonde"
          />
        </div>
        <div className="form-group">
          <label>Color de Piel</label>
          <input
            type="text"
            name="skinColor"
            value={formData.skinColor}
            onChange={handleChange}
            placeholder="Ej: Fair"
          />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Color de Ojos</label>
          <input
            type="text"
            name="eyeColor"
            value={formData.eyeColor}
            onChange={handleChange}
            placeholder="Ej: Blue"
          />
        </div>
        <div className="form-group">
          <label>Año de Nacimiento</label>
          <input
            type="text"
            name="birthYear"
            value={formData.birthYear}
            onChange={handleChange}
            placeholder="Ej: 19BBY"
          />
        </div>
      </div>
      <div className="form-group">
        <label>Género</label>
        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option value="">Seleccionar</option>
          <option value="male">Masculino</option>
          <option value="female">Femenino</option>
          <option value="n/a">No aplica</option>
        </select>
      </div>
      <button type="submit" className="submit-btn">Guardar Personaje</button>
    </form>
  )
}

export default CharacterForm
