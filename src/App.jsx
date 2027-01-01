// // // import { Outlet } from 'react-router'

// // // function App() {
// // //   return (
// // //     <main>
// // //       <Outlet />
// // //     </main>
// // //   )
// // // }

// // // export default App

// // import { Outlet } from 'react-router'
// // import NavBar from './components/NavBar'

// // function App() {
// //   return (
// //     <>
// //       <NavBar />
// //       <main className="mx-auto max-w-6xl p-6">
// //         <Outlet />
// //       </main>
// //     </>
// //   )
// // }

// // export default App


// import { useState } from 'react'
// import { Outlet } from 'react-router'
// import NavBar from './components/NavBar'

// function App() {
//   const [favorites, setFavorites] = useState([])

//   return (
//     <>
//       <NavBar />
//       <main className="mx-auto max-w-6xl p-6">
//         <Outlet context={{ favorites, setFavorites }} />
//       </main>
//     </>
//   )
// }

// export default App


import { useState } from 'react'
import { Outlet } from 'react-router'
import NavBar from './components/NavBar'

function App() {
  const [favorites, setFavorites] = useState([])
  const [currentUrl, setCurrentUrl] = useState('https://rickandmortyapi.com/api/character')

  return (
    <>
      <NavBar setCurrentUrl={setCurrentUrl} />
      <main className="mx-auto max-w-6xl p-6">
        <Outlet context={{ favorites, setFavorites, currentUrl, setCurrentUrl }} />
      </main>
    </>
  )
}

export default App