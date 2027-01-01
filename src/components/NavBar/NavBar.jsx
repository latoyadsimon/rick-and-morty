// // // import Container from 'react-bootstrap/Container'
// // // import Nav from 'react-bootstrap/Nav'
// // // import Navbar from 'react-bootstrap/Navbar'
// // // import { Link } from 'react-router'

// // // function NavBar() {
// // //   return (
// // //     <Navbar bg="dark" data-bs-theme="dark">
// // //       <Container>
// // //         <Navbar.Brand as={Link} to="/">Rick and Morty</Navbar.Brand>
// // //         <Nav>
// // //           <Nav.Link as={Link} to="/">Home</Nav.Link>
// // //           <Nav.Link as={Link} to="/about">About</Nav.Link>
// // //         </Nav>
// // //       </Container>
// // //     </Navbar>
// // //   )
// // // }

// // // export default NavBar

// // import Container from 'react-bootstrap/Container'
// // import Nav from 'react-bootstrap/Nav'
// // import Navbar from 'react-bootstrap/Navbar'
// // import { Link } from 'react-router'

// // function NavBar() {
// //   return (
// //     <Navbar bg="dark" data-bs-theme="dark">
// //       <Container className="flex-wrap">
// //         <Navbar.Brand as={Link} to="/">Rick and Morty</Navbar.Brand>
// //         <Nav className="flex-wrap">
// //           <Nav.Link as={Link} to="/">Home</Nav.Link>
// //           <Nav.Link as={Link} to="/about">About</Nav.Link>
// //           <Nav.Link as={Link} to="/characters">Characters</Nav.Link>
// //         </Nav>
// //       </Container>
// //     </Navbar>
// //   )
// // }

// // export default NavBar


// import Container from 'react-bootstrap/Container'
// import Nav from 'react-bootstrap/Nav'
// import Navbar from 'react-bootstrap/Navbar'
// import { Link } from 'react-router'
// import BackButton from '../BackButton'

// function NavBar() {
//   return (
//     <Navbar bg="dark" data-bs-theme="dark">
//       <Container className="flex-wrap">
//         <Navbar.Brand as={Link} to="/">Rick and Morty</Navbar.Brand>
//         <Nav className="flex-wrap align-items-center">
//           <BackButton />
//           <Nav.Link as={Link} to="/">Home</Nav.Link>
//           <Nav.Link as={Link} to="/about">About</Nav.Link>
//           <Nav.Link as={Link} to="/characters">Characters</Nav.Link>
//           <Nav.Link as={Link} to="/favorites">Favorites</Nav.Link>
//         </Nav>
//       </Container>
//     </Navbar>
//   )
// }

// export default NavBar

import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import { Link } from 'react-router'
import BackButton from '../BackButton'
import SearchBar from '../SearchBar'

function NavBar({ setCurrentUrl }) {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container className="flex-wrap">
        <Navbar.Brand as={Link} to="/">Rick and Morty</Navbar.Brand>
        <Nav className="flex-wrap align-items-center">
          <BackButton />
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/about">About</Nav.Link>
          <Nav.Link as={Link} to="/characters">Characters</Nav.Link>
          <Nav.Link as={Link} to="/favorites">Favorites</Nav.Link>
        </Nav>
        <SearchBar setCurrentUrl={setCurrentUrl} />
      </Container>
    </Navbar>
  )
}

export default NavBar