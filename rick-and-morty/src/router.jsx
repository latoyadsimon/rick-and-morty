// import { createBrowserRouter } from 'react-router'
// import App from './App.jsx'
// import HomePage from './pages/HomePage.jsx'

// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <App />,
//     children: [{ index: true, element: <HomePage /> }],
//   },
// ])

// export default router

import { createBrowserRouter } from 'react-router'
import App from './App.jsx'
import AboutPage from './pages/AboutPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFound from './pages/NotFound.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router