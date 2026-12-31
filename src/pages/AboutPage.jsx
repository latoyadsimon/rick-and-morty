// import Card from 'react-bootstrap/Card'

// function AboutPage() {
//   return (
//     <Card body>
//       <h1>About the show</h1>
//       <p>
//         Rick and Morty is an animated sci-fi comedy about a scientist who drags his grandson on adventures across dimensions.
//       </p>
//     </Card>
//   )
// }

// export default AboutPage


import axios from 'axios'
import { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card'

function AboutPage() {
  const [episodeCount, setEpisodeCount] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    axios
      .get('https://rickandmortyapi.com/api/episode')
      .then((response) => {
        if (!ignore) setEpisodeCount(response.data.info.count)
      })
      .catch(() => {
        if (!ignore) setError('Could not load the episode count.')
      })

    return () => {
      ignore = true
    }
  }, [])

  return (
    <Card body>
      <h1>About the show</h1>
      <p>
        Rick and Morty is an animated sci-fi comedy about a scientist who drags
        his grandson on adventures across dimensions.
      </p>
      {error && <p>{error}</p>}
      {episodeCount && <p id="episode-count">Episodes: {episodeCount}</p>}
    </Card>
  )
}

export default AboutPage