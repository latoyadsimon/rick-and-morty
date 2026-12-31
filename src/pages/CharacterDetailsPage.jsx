import axios from 'axios'
import { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card'
import Spinner from 'react-bootstrap/Spinner'
import { Link, useParams } from 'react-router'
import FavoriteButton from '../components/FavoriteButton'

function CharacterDetailsPage() {
  const { id } = useParams()
  const [character, setCharacter] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    axios
      .get(`https://rickandmortyapi.com/api/character/${id}`)
      .then((response) => {
        if (!ignore) {
          setCharacter(response.data)
          setError('')
        }
      })
      .catch(() => {
        if (!ignore) setError('Character not found')
      })

    return () => {
      ignore = true
    }
  }, [id])

  if (error) {
    return (
      <>
        <p>{error}</p>
        <Link to="/characters">See all characters</Link>
      </>
    )
  }
  if (!character) return <Spinner animation="border" aria-label="Loading" />

  const episodes = character.episode.map((url) => url.split('/').at(-1))

  return (
    <Card className="mx-auto max-w-md">
      <Card.Img variant="top" src={character.image} alt={character.name} />
      <Card.Body>
        <h1>{character.name}</h1>
        <ul>
          <li>ID: {character.id}</li>
          <li>Status: {character.status}</li>
          <li>Species: {character.species}</li>
          <li>Type: {character.type || 'none listed'}</li>
          <li>Gender: {character.gender}</li>
          <li>Origin: {character.origin.name}</li>
          <li>Location: {character.location.name}</li>
          <li>Episodes: {episodes.join(', ')}</li>
          <li>Added: {new Date(character.created).toLocaleDateString()}</li>
        </ul>
        <FavoriteButton character={character} />
      </Card.Body>
    </Card>
  )
}

export default CharacterDetailsPage