// import { Outlet } from 'react-router'

// function App() {
//   return (
//     <main>
//       <Outlet />
//     </main>
//   )
// }

// export default App

import { Outlet } from 'react-router'
import NavBar from './components/NavBar'

function App() {
  return (
    <>
      <NavBar />
      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </>
  )
}

export default App