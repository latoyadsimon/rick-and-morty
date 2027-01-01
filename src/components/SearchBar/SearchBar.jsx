import { useState } from 'react'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import { useNavigate } from 'react-router'

function SearchBar({ setCurrentUrl }) {
  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    const name = searchText.trim().toLowerCase()

    if (name) {
      setCurrentUrl(`https://rickandmortyapi.com/api/character?name=${name}`)
    } else {
      setCurrentUrl('https://rickandmortyapi.com/api/character')
    }
    navigate('/characters')
  }

  return (
    <Form className="flex gap-2" onSubmit={handleSubmit}>
      <Form.Control
        id="character-search"
        type="text"
        placeholder="Search by name"
        aria-label="Search characters by name"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />
      <Button type="submit" variant="success">
        Search
      </Button>
    </Form>
  )
}

export default SearchBar