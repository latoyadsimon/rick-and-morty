import Button from 'react-bootstrap/Button'
import { useLocation, useNavigate } from 'react-router'

function BackButton() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleClick = () => {
    if (location.key === 'default') {
      navigate('/')
    } else {
      navigate(-1)
    }
  }

  return (
    <Button variant="light" size="sm" aria-label="Go back" onClick={handleClick}>
      ← Back
    </Button>
  )
}

export default BackButton