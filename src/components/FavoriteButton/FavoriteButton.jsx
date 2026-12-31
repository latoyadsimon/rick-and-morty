import Button from 'react-bootstrap/Button'
import { useOutletContext } from 'react-router'

const MAX_FAVORITES = 4

function FavoriteButton({ character }) {
  const { favorites, setFavorites } = useOutletContext()

  const isFavorite = favorites.some((favorite) => favorite.id === character.id)
  const isFull = favorites.length >= MAX_FAVORITES

  const addFavorite = () => {
    setFavorites([...favorites, character])
  }

  const removeFavorite = () => {
    setFavorites(favorites.filter((favorite) => favorite.id !== character.id))
  }

  if (isFavorite) {
    return (
      <Button variant="danger" onClick={removeFavorite}>
        Remove favorite
      </Button>
    )
  }

  return (
    <Button variant="success" disabled={isFull} onClick={addFavorite}>
      {isFull ? 'Favorites full' : 'Add favorite'}
    </Button>
  )
}

export default FavoriteButton