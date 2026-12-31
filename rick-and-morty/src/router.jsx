// // import { createBrowserRouter } from 'react-router'
// // import App from './App.jsx'
// // import HomePage from './pages/HomePage.jsx'

// // const router = createBrowserRouter([
// //   {
// //     path: '/',
// //     element: <App />,
// //     children: [{ index: true, element: <HomePage /> }],
// //   },
// // ])

// // export default router

// // import { createBrowserRouter } from 'react-router'
// // import App from './App.jsx'
// // import AboutPage from './pages/AboutPage.jsx'
// // import HomePage from './pages/HomePage.jsx'
// // import NotFound from './pages/NotFound.jsx'

// // const router = createBrowserRouter([
// //   {
// //     path: '/',
// //     element: <App />,
// //     children: [
// //       { index: true, element: <HomePage /> },
// //       { path: 'about', element: <AboutPage /> },
// //       { path: '*', element: <NotFound /> },
// //     ],
// //   },
// // ])

// // export default router


// import { createBrowserRouter } from 'react-router'
// import App from './App.jsx'
// import AboutPage from './pages/AboutPage.jsx'
// import CharactersPage from './pages/CharactersPage.jsx'
// import HomePage from './pages/HomePage.jsx'
// import NotFound from './pages/NotFound.jsx'

// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <App />,
//     children: [
//       { index: true, element: <HomePage /> },
//       { path: 'about', element: <AboutPage /> },
//       { path: 'characters', element: <CharactersPage /> },
//       { path: '*', element: <NotFound /> },
//     ],
//   },
// ])

// export default router

// import { createBrowserRouter } from 'react-router'
import { createBrowserRouter, createHashRouter } from 'react-router'
import App from './App.jsx'
import AboutPage from './pages/AboutPage.jsx'
import CharacterDetailsPage from './pages/CharacterDetailsPage.jsx'
import CharactersPage from './pages/CharactersPage.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import FavoriteCharactersPage from './pages/FavoriteCharactersPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFound from './pages/NotFound.jsx'



// GitHub Pages can't send every path to index.html, so the built app uses #/about.
const createRouter = import.meta.env.PROD ? createHashRouter : createBrowserRouter

const router = createRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'about', element: <AboutPage /> },
          { path: 'characters', element: <CharactersPage /> },
          { path: 'characters/:id', element: <CharacterDetailsPage /> },
          { path: 'favorites', element: <FavoriteCharactersPage /> },
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
])

export default router