import './CharacterList.css'

const placeholderImage = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="%23ddd"/><text x="50%" y="50%" font-size="24" text-anchor="middle" fill="%23666" dy=".35em">No Image</text></svg>'

function CharacterList({ characters, onCharacterDeleted, isSwapi = false }) {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este personaje?')) {
      try {
        const response = await fetch(`${API_URL}/api/characters/${id}`, {
          method: 'DELETE',
        })
        if (response.ok) {
          onCharacterDeleted?.(id)
          alert('Personaje eliminado')
        }
      } catch (error) {
        console.error('Error al eliminar:', error)
      }
    }
  }

  if (characters.length === 0) {
    return <p className="no-data">No hay personajes disponibles</p>
  }

  return (
    <div className="character-list">
      {characters.map((character) => (
        <div key={character._id || character.url} className="character-card">
          {/* Mostrar imagen si disponible */}
          <div className="character-image-container">
            <img 
              src={character.image || placeholderImage} 
              alt={character.name}
              className="character-image"
              onError={(e) => {
                e.target.onerror = null
                e.target.src = placeholderImage
              }}
            />
          </div>
          
          <div className="character-info">
            <h3>{character.name}</h3>
            
            <div className="character-details">
              {character.height && <p><strong>Altura:</strong> {character.height} cm</p>}
              {character.mass && <p><strong>Peso:</strong> {character.mass} kg</p>}
              {character.hair_color && <p><strong>Cabello:</strong> {character.hair_color}</p>}
              {character.skin_color && <p><strong>Piel:</strong> {character.skin_color}</p>}
              {character.eye_color && <p><strong>Ojos:</strong> {character.eye_color}</p>}
              {character.birth_year && <p><strong>Año Nacimiento:</strong> {character.birth_year}</p>}
              {character.gender && <p><strong>Género:</strong> {character.gender}</p>}
              
              {/* Datos adicionales de SWAPI */}
              {isSwapi && (
                <>
                  {character.homeworld && <p><strong>Homeworld:</strong> {character.homeworld}</p>}
                  {character.films && character.films.length > 0 && (
                    <p><strong>Películas:</strong> {character.films.length}</p>
                  )}
                  {character.vehicles && character.vehicles.length > 0 && (
                    <p><strong>Vehículos:</strong> {character.vehicles.length}</p>
                  )}
                  {character.starships && character.starships.length > 0 && (
                    <p><strong>Naves:</strong> {character.starships.length}</p>
                  )}
                </>
              )}
            </div>
            
            {onCharacterDeleted && !isSwapi && (
              <button 
                className="delete-btn"
                onClick={() => handleDelete(character._id)}
              >
                Eliminar
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default CharacterList
