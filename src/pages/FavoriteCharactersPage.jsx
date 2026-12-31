import { Link, useOutletContext } from 'react-router'
import CharacterCard from '../components/CharacterCard'

function FavoriteCharactersPage() {
  const { favorites } = useOutletContext()

  return (
    <>
      <h1>Favorites ({favorites.length}/4)</h1>
      {favorites.length === 0 ? (
        <p>
          No favorites yet. <Link to="/characters">Pick some characters</Link>
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {favorites.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </>
  )
}

export default FavoriteCharactersPage