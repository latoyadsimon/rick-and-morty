// import axios from 'axios'
// import { useEffect, useState } from 'react'
// import Spinner from 'react-bootstrap/Spinner'
// import CharacterCard from '../components/CharacterCard'

// function CharactersPage() {
//   const [characters, setCharacters] = useState([])
//   const [error, setError] = useState('')

//   useEffect(() => {
//     let ignore = false

//     axios
//       .get('https://rickandmortyapi.com/api/character')
//       .then((response) => {
//         if (!ignore) setCharacters(response.data.results)
//       })
//       .catch(() => {
//         if (!ignore) setError('Could not load characters. Wait a minute, then refresh.')
//       })

//     return () => {
//       ignore = true
//     }
//   }, [])

//   if (error) return <p>{error}</p>
//   if (characters.length === 0) return <Spinner animation="border" aria-label="Loading" />

//   return (
//     <>
//       <h1>Characters</h1>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//         {characters.map((character) => (
//           <CharacterCard key={character.id} character={character} />
//         ))}
//       </div>
//     </>
//   )
// }

// export default CharactersPage

import axios from 'axios'
import { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button'
import Spinner from 'react-bootstrap/Spinner'
import { useOutletContext } from 'react-router'
import CharacterCard from '../components/CharacterCard'

function CharactersPage() {
//   const [currentUrl, setCurrentUrl] = useState('https://rickandmortyapi.com/api/character')

  const { currentUrl, setCurrentUrl } = useOutletContext()
  const [characters, setCharacters] = useState([])
  const [next, setNext] = useState(null)
  const [previous, setPrevious] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    axios
      .get(currentUrl)
      .then((response) => {
        if (!ignore) {
          setCharacters(response.data.results)
          setNext(response.data.info.next)
        //   setPrevious(response.data.info.prev)
          setError('')
        }
      })
      .catch(() => {
        // if (!ignore) setError('Could not load characters. Wait a minute, then refresh.')
        if (!ignore) setError('Could not load characters. Try another name, or wait a minute and refresh.')
      })

    return () => {
      ignore = true
    }
  }, [currentUrl])

  if (error) return <p>{error}</p>
  if (characters.length === 0) return <Spinner animation="border" aria-label="Loading" />

  return (
    <>
      <h1>Characters</h1>
      <div className="my-4 flex justify-between">
        <Button disabled={!previous} onClick={() => setCurrentUrl(previous)}>
          Previous
        </Button>
        <Button disabled={!next} onClick={() => setCurrentUrl(next)}>
          Next
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </>
  )
}

export default CharactersPage