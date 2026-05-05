import { useState, useEffect } from 'react'
import CharacterList from './components/CharacterList'
import CharacterForm from './components/CharacterForm'
import './App.css'

function App() {
  const [characters, setCharacters] = useState([])
  const [swapiCharacters, setSwapiCharacters] = useState([])
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('local')

  // Cargar personajes locales
  useEffect(() => {
    if (activeTab === 'local') {
      fetchLocalCharacters()
    } else {
      fetchSwapiCharacters()
    }
  }, [activeTab])

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  const fetchLocalCharacters = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/api/characters`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setCharacters(data)
    } catch (error) {
      console.error('Error al cargar personajes locales:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchSwapiCharacters = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/api/star-wars/characters`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setSwapiCharacters(data.results || [])
    } catch (error) {
      console.error('Error al cargar personajes de SWAPI:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCharacterAdded = () => {
    fetchLocalCharacters()
  }

  const handleCharacterDeleted = (id) => {
    setCharacters(characters.filter(char => char._id !== id))
  }

  return (
    <div className="App">
      <header className="header">
        <h1>⭐ Star Wars Characters App</h1>
        <p>Explora personajes de Star Wars</p>
      </header>

      <div className="container">
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'local' ? 'active' : ''}`}
            onClick={() => setActiveTab('local')}
          >
            Mi Base de Datos
          </button>
          <button
            className={`tab-btn ${activeTab === 'swapi' ? 'active' : ''}`}
            onClick={() => setActiveTab('swapi')}
          >
            API Star Wars (SWAPI)
          </button>
        </div>

        {activeTab === 'local' && (
          <div className="content">
            <CharacterForm onCharacterAdded={handleCharacterAdded} />
            {loading ? (
              <p className="loading">Cargando...</p>
            ) : (
              <CharacterList 
                characters={characters} 
                onCharacterDeleted={handleCharacterDeleted}
              />
            )}
          </div>
        )}

        {activeTab === 'swapi' && (
          <div className="content">
            {loading ? (
              <p className="loading">Cargando...</p>
            ) : (
              <CharacterList characters={swapiCharacters} isSwapi={true} />
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
