import Card from 'react-bootstrap/Card'

function CharacterCard({ character }) {
  return (
    <Card className="character-card">
      <Card.Img variant="top" src={character.image} alt={character.name} />
      <Card.Body>
        <Card.Title>{character.name}</Card.Title>
        <Card.Text>
          {character.status} · {character.species}
        </Card.Text>
      </Card.Body>
    </Card>
  )
}

export default CharacterCard