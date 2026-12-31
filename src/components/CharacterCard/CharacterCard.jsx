// import Card from 'react-bootstrap/Card'

// function CharacterCard({ character }) {
//   return (
//     <Card className="character-card">
//       <Card.Img variant="top" src={character.image} alt={character.name} />
//       <Card.Body>
//         <Card.Title>{character.name}</Card.Title>
//         <Card.Text>
//           {character.status} · {character.species}
//         </Card.Text>
//       </Card.Body>
//     </Card>
//   )
// }

// export default CharacterCard

import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Stack from 'react-bootstrap/Stack'
import { Link } from 'react-router'
import FavoriteButton from '../FavoriteButton'

function CharacterCard({ character }) {
  return (
    <Card className="character-card">
      <Card.Img variant="top" src={character.image} alt={character.name} />
      <Card.Body>
        <Card.Title>{character.name}</Card.Title>
        <Card.Text>
          {character.status} · {character.species}
        </Card.Text>
        <Stack direction="horizontal" gap={2} className="flex-wrap">
          <Button as={Link} to={`/characters/${character.id}`} variant="outline-primary">
            Details
          </Button>
          <FavoriteButton character={character} />
        </Stack>
      </Card.Body>
    </Card>
  )
}

export default CharacterCard