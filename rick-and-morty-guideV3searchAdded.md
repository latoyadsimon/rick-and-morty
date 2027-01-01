# Rick and Morty React: my project guide

Follows the class READMEs in order: [Part I](https://github.com/Code-Platoon-Assignments/Rick-and-Morty-React), [Part II](https://github.com/Code-Platoon-Assignments/Rick-and-Morty-React-II), [Part III](https://github.com/Code-Platoon-Assignments/Rick-and-Morty-React-III), [Part IV](https://github.com/Code-Platoon-Assignments/Rick-and-Morty-React-IV).

## Progress

- [x] Lesson 1: Part I, one routed page
- [x] Lesson 2A: Part II, styling, Cypress, About, NotFound, NavBar
- [x] Lesson 2B: Part II, API data, character cards, pagination, error page
- [x] Lesson 3: Part III, character details and Back button
- [x] Lesson 4: Part IV, favorites
- [x] Lesson 5: Deploy to GitHub Pages with automatic tests
- [x] Lesson 6: Add a search bar

## How to use this guide

**Project root** means the main `rick-and-morty` folder, the one that contains `package.json`. Every file path in this guide starts from there. For example, `src/App.jsx` means the `App.jsx` file inside the `src` folder inside `rick-and-morty`.

**Run every command from the project root**, unless a step says otherwise. To check where you are, run `ls`. You should see `package.json` in the list. If you don't, use `cd` to move into `rick-and-morty`.

**You will use two terminals:**

- **Terminal 1** runs the app with `npm run dev`. It stays busy while the app runs. Press `Ctrl+C` to stop it.
- **Terminal 2** is for everything else. In VS Code, open it with Terminal > New Terminal.

**Each file step starts with one of these words:**

- **Create:** the file doesn't exist yet. The step gives a `touch` command that makes an empty file. Open it and paste in the full contents.
- **Replace:** the file exists. Delete everything in it and paste in the full contents.
- **Edit:** the file exists. Change only the part shown.

Save each file after you change it.

**Some code has a comment above it that says "Curriculum version".** The comment shows how your lessons write the same thing. The code below the comment is what this project runs. Both work, so use the one you understand best, but only one at a time.

**After most code blocks** you will find "What this does" or "What the tests check". Read those before moving on.

## Where everything goes

This is the finished project. The number shows the step that creates each file. Files with no number come from Vite.

```text
rick-and-morty/                          <- project root
├── .github/
│   └── workflows/
│       └── ci-cd.yml                    5.10
├── cypress/
│   ├── e2e/
│   │   ├── characters.cy.js             2.14
│   │   ├── details.cy.js                3.1
│   │   ├── favorites.cy.js              4.1
│   │   ├── navigation.cy.js             2.6
│   │   └── search.cy.js                 6.2
│   └── e2e-prod/
│       └── smoke.cy.js                  5.9
├── src/
│   ├── components/
│   │   ├── BackButton/                  3.5
│   │   │   ├── BackButton.jsx
│   │   │   └── index.js
│   │   ├── CharacterCard/               2.15
│   │   │   ├── CharacterCard.jsx
│   │   │   └── index.js
│   │   ├── FavoriteButton/              4.3
│   │   │   ├── FavoriteButton.jsx
│   │   │   └── index.js
│   │   ├── NavBar/                      2.10
│   │   │   ├── NavBar.jsx
│   │   │   └── index.js
│   │   └── SearchBar/                   6.3
│   │       ├── SearchBar.jsx
│   │       └── index.js
│   ├── pages/
│   │   ├── AboutPage.jsx                2.7
│   │   ├── CharacterDetailsPage.jsx     3.2
│   │   ├── CharactersPage.jsx           2.16
│   │   ├── ErrorPage.jsx                2.19
│   │   ├── FavoriteCharactersPage.jsx   4.5
│   │   ├── HomePage.jsx                 1.2
│   │   └── NotFound.jsx                 2.8
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── router.jsx                       1.4
├── .gitignore
├── cypress.config.js                    2.5
├── index.html
├── package.json
└── vite.config.js
```

## Lesson 1: Part I

**Curriculum:** [React and Vite](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/2-react-and-requests/1-react-and-vite/) and [Intro to React Router](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/7-intro-to-react-router/1-intro-react-router/). Lecture 1.

**Big idea:** `App` is a picture frame, each page is a picture, and `<Outlet />` is the opening. The URL decides which picture shows.

```text
index.html -> main.jsx -> RouterProvider -> router.jsx -> App -> <Outlet /> -> HomePage
```

### 1.1 Create the project

**Where:** open a terminal in the folder where you keep your class projects. The project root doesn't exist yet.

Check your Node version. You need 22.22 or newer:

```sh
node -v
```

Create the project. If Vite offers to install and start it for you, choose No:

```sh
npm create vite@latest rick-and-morty -- --template react
```

Move into the new folder. This is your project root:

```sh
cd rick-and-morty
```

Install the packages:

```sh
npm install
npm install react-router
```

Start the app. This terminal is now Terminal 1:

```sh
npm run dev
```

**Check:** open `http://localhost:5173/` in your browser. Vite's starter page loads.

### 1.2 Create HomePage

**Create** `src/pages/HomePage.jsx`. In Terminal 2, from the project root:

```sh
mkdir -p src/pages
touch src/pages/HomePage.jsx
```

**Full contents of `src/pages/HomePage.jsx`:**

```jsx
function HomePage() {
  return (
    <section>
      <h1>Your couch. Infinite universes.</h1>
      <p>A genius grandpa, a nervous grandson and one very unstable portal gun.</p>
    </section>
  )
}

export default HomePage
```

**What this does:**

- `function HomePage()` is a **component**: a function that returns what to show on screen. Its name must start with a capital letter.
- `return ( ... )` holds the page's content. It can only give back one outer element, so `<section>` wraps the other two.
- `export default HomePage` lets other files import this page.

Change the headline and sentence to your own words.

### 1.3 Turn App into the frame

**Replace** `src/App.jsx`. It already exists.

**Full contents of `src/App.jsx`:**

```jsx
import { Outlet } from 'react-router'

function App() {
  return (
    <main>
      <Outlet />
    </main>
  )
}

export default App
```

**What this does:**

- `App` holds whatever every page shares.
- `<Outlet />` is the gap where the current page appears. The router fills it, not you.

The browser may be blank or show an error until 1.5 is done.

Nothing uses `src/App.css` now, so delete it. From the project root:

```sh
rm src/App.css
```

### 1.4 Create the router

**Create** `src/router.jsx`. It goes directly in `src`, next to `App.jsx`. From the project root:

```sh
touch src/router.jsx
```

**Full contents of `src/router.jsx`:**

```jsx
import { createBrowserRouter } from 'react-router'
import App from './App.jsx'
import HomePage from './pages/HomePage.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [{ index: true, element: <HomePage /> }],
  },
])

export default router
```

**What this does:**

- The `[ ]` is a list of routes. Each `{ }` is one route.
- `path: '/'` with `element: <App />` means "for this site, show `App`".
- `children` are the pages that can appear in `App`'s outlet.
- `index: true` marks the default child, shown at exactly `/`.

### 1.5 Connect the router

**Replace** `src/main.jsx`. It already exists.

**Full contents of `src/main.jsx`:**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import './index.css'
import router from './router.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
```

**What this does:**

- `document.getElementById('root')` finds the empty `<div id="root">` in `index.html`. React puts your whole app inside it.
- `RouterProvider` starts the router. In `router={router}`, the left side is the prop name it expects and the right side is the router you imported.
- `StrictMode` is a development helper. It runs effects twice on purpose while you develop, to help you find mistakes.

`RouterProvider` comes from `react-router/dom`. Everything else comes from `react-router`. Version 8 removed `react-router-dom` ([changelog](https://reactrouter.com/8.0.0/changelog)).

**Check:** your headline shows at `http://localhost:5173/`.

### 1.6 Review questions

1. **Why does `main.jsx` no longer import `App`?** It renders `RouterProvider`, which gets the router. `router.jsx` imports `App` and says when to show it.
2. **Which pages show an `<h2>` written above `<Outlet />` in `App`?** Every page, because `App` stays on screen while the outlet's content changes.
3. **What route shows `AboutPage` at `/about`?** `{ path: 'about', element: <AboutPage /> }`

**`path` or `index`?** `path` takes text and names a URL. `index` only takes `true` and marks the default page, shown at the parent's own URL.

## Lesson 2A: Part II, first half

**Curriculum:** [Tailwind](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/6-components-utilities/1-tailwind/), [React Bootstrap](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/6-components-utilities/2-bootstrap/), [Cypress and React](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/3-e2e-testing/1-cypress-react/) and [React Router Pages](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/7-intro-to-react-router/2-adding-router-pages/). Lecture 2, 0:02 to 24:57.

### 2.1 Install the packages

**Where:** Terminal 1. Press `Ctrl+C` to stop the app. Then, from the project root:

```sh
npm install react-bootstrap bootstrap axios
npm install tailwindcss @tailwindcss/vite
npm install -D cypress
```

**What this does:**

- `react-bootstrap` and `bootstrap` give you ready-made pieces, such as cards and buttons, and their styles.
- `axios` sends requests to the API.
- `tailwindcss` and `@tailwindcss/vite` give you short class names for layout and spacing.
- `cypress` runs your tests. `-D` marks it as a tool for development, not part of the finished app.

`axios` isn't used until Lesson 2B.

**WSL only:** Cypress needs some Linux system libraries. Find your Ubuntu version first:

```sh
lsb_release -r
```

If it says 24.04 or newer, run:

```sh
sudo apt-get update
sudo apt-get install libgtk-3-0t64 libgbm-dev libnotify-dev libnss3 libxss1 libasound2t64 libxtst6 xauth xvfb
```

If it says 22.04, run:

```sh
sudo apt-get update
sudo apt-get install libgtk-3-0 libgbm-dev libnotify-dev libnss3 libxss1 libasound2 libxtst6 xauth xvfb
```

These commands come from the [Cypress install guide](https://docs.cypress.io/app/get-started/install-cypress). Newer versions of npm can also skip Cypress's own download. This command finishes it, and does nothing if it is already done:

```sh
npx cypress install
```

### 2.2 Turn on Tailwind

**Replace** `vite.config.js`. It already exists in the project root, not in `src`.

**Full contents of `vite.config.js`:**

```js
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

**What this does:** `plugins` lists the extras Vite uses. `react()` was already there. `tailwindcss()` is new.

**Replace** `src/index.css`. It already exists. Delete all of the starter styles so that this one line is all that's left.

**Full contents of `src/index.css`:**

```css
@import "tailwindcss" important;
```

**What this does:** it loads Tailwind. The word `important` makes Tailwind win when it and Bootstrap disagree.

### 2.3 Turn on Bootstrap

**Replace** `src/main.jsx`. The only change is the new Bootstrap line, which must stay above `./index.css`.

**Full contents of `src/main.jsx`:**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import router from './router.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
```

**What this does:** the new line loads Bootstrap's styles for the whole app. Without it, Bootstrap's components appear with no styling.

### 2.4 Style HomePage

**Replace** `src/pages/HomePage.jsx`. Then put your own headline and sentence back in place of mine.

**Full contents of `src/pages/HomePage.jsx`:**

```jsx
function HomePage() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-5xl font-bold">Your couch. Infinite universes.</h1>
      <p>A genius grandpa, a nervous grandson and one very unstable portal gun.</p>
    </section>
  )
}

export default HomePage
```

Each word in these two `className`s is a Tailwind style with a fixed meaning, so spell them exactly:

- `py-16` adds space above and below.
- `text-center` centers the text.
- `text-5xl` makes the headline large.
- `font-bold` makes it bold.

The `<p>` has no `className` because it doesn't need one.

Start the app again in Terminal 1, from the project root:

```sh
npm run dev
```

**Check:** your headline is large and centered at `http://localhost:5173/`.

### 2.5 Configure Cypress

**Create** `cypress.config.js` in the project root, next to `package.json`. Don't put it in `src`. In Terminal 2, from the project root:

```sh
touch cypress.config.js
```

**Full contents of `cypress.config.js`:**

```js
import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173/',
    supportFile: false,
  },
  viewportWidth: 1024,
  viewportHeight: 768,
})
```

**What this does:**

- `baseUrl` is your app's address, so a test can say `cy.visit('/about')` instead of the full URL.
- `supportFile: false` tells Cypress you aren't using its optional helper file.
- `viewportWidth` and `viewportHeight` set the size of the test browser's page.

**Edit** `package.json` in the project root. Find `"scripts"` and add the two `cy:` lines. The line before them needs a comma at the end. Leave the rest of the file alone. The section should look like this:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "oxlint",
  "preview": "vite preview",
  "cy:open": "cypress open --e2e",
  "cy:run": "cypress run"
},
```

**What this does:**

- `npm run cy:open` opens the Cypress window, where you watch tests run.
- `npm run cy:run` runs every test in the terminal, with no window.

**Edit** `.gitignore` in the project root. Its name starts with a dot, so `ls` hides it, but VS Code shows it. Add these two lines at the bottom:

```text
cypress/videos
cypress/screenshots
```

**What this does:** it tells Git not to save the videos and pictures that Cypress makes.

### 2.6 Write the tests

**Create** `cypress/e2e/navigation.cy.js`. The `cypress` folder goes in the project root, next to `src`. From the project root:

```sh
mkdir -p cypress/e2e
touch cypress/e2e/navigation.cy.js
```

**Full contents of `cypress/e2e/navigation.cy.js`:**

```js
describe('navigation', () => {
  it('shows the attention getter on the home page', () => {
    cy.visit('/')
    cy.contains('h1', 'Infinite universes').should('be.visible')
  })

  it('shows the about page', () => {
    cy.visit('/about')
    cy.contains('h1', 'About the show').should('be.visible')
  })

  it('shows the not found page for a bad URL', () => {
    cy.visit('/banana')
    cy.contains('This page does not exist').should('be.visible')
  })

  it('moves between pages without a full reload', () => {
    cy.visit('/')
    cy.window().then((win) => {
      win.stillHere = true
    })
    cy.get('nav').contains('a', 'About').click()
    cy.location('pathname').should('eq', '/about')
    // Curriculum version:
    // cy.window().its('stillHere').should('eq', true)
    cy.window().should('have.property', 'stillHere', true)
  })
})
```

**What the tests check:**

1. The home page shows your headline.
2. `/about` shows the About page.
3. A URL that doesn't exist shows your 404 message.
4. Clicking About changes the page without reloading the app. The test puts a mark on the browser window and checks that it's still there afterward. A reload would erase it.

**How to read a test:**

- `describe` groups tests. `it` is one test, named for what it checks.
- `cy.visit` opens a page.
- `cy.get` finds an element, such as `nav`. `cy.contains` finds an element by its text.
- `.click()` clicks it. `.should(...)` says what must be true.
- Cypress keeps trying for about 4 seconds before it calls something a failure.

In the first test, change `Infinite universes` to words from your own headline.

**Run the tests.** Leave Terminal 1 running the app. In Terminal 2, from the project root:

```sh
npm run cy:open
```

In the Cypress window, pick a browser and click its start button. Then click `navigation.cy.js`.

**Check:** the first test passes and the other three fail. That's expected, because those pages don't exist yet. Leave Cypress open, because it reruns when you save the test file. After you change app code, click its rerun button.

Cypress keeps Terminal 2 busy, so open a third terminal for the commands below. It also needs to be in the project root.

### 2.7 Create AboutPage

**Create** `src/pages/AboutPage.jsx`. From the project root:

```sh
touch src/pages/AboutPage.jsx
```

**Full contents of `src/pages/AboutPage.jsx`:**

```jsx
import Card from 'react-bootstrap/Card'

function AboutPage() {
  return (
    <Card body>
      <h1>About the show</h1>
      <p>
        Rick and Morty is an animated sci-fi comedy about a scientist who drags
        his grandson on adventures across dimensions.
      </p>
    </Card>
  )
}

export default AboutPage
```

**What this does:** `Card` comes from React Bootstrap and draws a box with a border. `body` adds space inside it. You add live data to this page in step 2.13.

### 2.8 Create NotFound

**Create** `src/pages/NotFound.jsx`. From the project root:

```sh
touch src/pages/NotFound.jsx
```

**Full contents of `src/pages/NotFound.jsx`:**

```jsx
import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1>404: Wrong dimension</h1>
      <p>This page does not exist.</p>
      <Link to="/">Portal back home</Link>
    </section>
  )
}

export default NotFound
```

**What this does:**

- `<Link to="/">` goes to the home page without reloading the app. A plain `<a href>` would reload everything and wipe your state.
- `py-16` adds space above and below, and `text-center` centers the text.

### 2.9 Add both pages to the router

**Replace** `src/router.jsx`. It has two new imports and two new routes.

**Full contents of `src/router.jsx`:**

```jsx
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
```

**What this does:**

- `path: 'about'` shows `AboutPage` at `/about`. Child paths don't start with a slash, because they build on the parent's path.
- `path: '*'` means "any URL that nothing else matched", so it shows `NotFound`.

**Check:** visit `http://localhost:5173/about` and `http://localhost:5173/banana`. The second one shows your 404 message. Three Cypress tests now pass.

### 2.10 Create the NavBar

**Create** two files in a new folder, `src/components/NavBar`. From the project root:

```sh
mkdir -p src/components/NavBar
touch src/components/NavBar/NavBar.jsx
touch src/components/NavBar/index.js
```

**Full contents of `src/components/NavBar/NavBar.jsx`:**

```jsx
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import { Link } from 'react-router'

function NavBar() {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">Rick and Morty</Navbar.Brand>
        <Nav>
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/about">About</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default NavBar
```

**What this does:**

- `Navbar`, `Container` and `Nav` are React Bootstrap pieces that lay out the bar. `Navbar.Brand` is the site name.
- `as={Link}` means "look like Bootstrap, but behave like a router `Link`". That's why clicking doesn't reload the app.
- `bg="dark"` and `data-bs-theme="dark"` give a dark bar with light text.

**Full contents of `src/components/NavBar/index.js`:**

```js
export { default } from './NavBar.jsx'
```

`index.js` lets other files import the NavBar using only the folder name.

### 2.11 Show the NavBar on every page

**Replace** `src/App.jsx`.

**Full contents of `src/App.jsx`:**

```jsx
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
```

**What this does:** `<NavBar />` sits outside `<Outlet />`, so it stays on every page. In `<main>`, `mx-auto` centers the content, `max-w-6xl` limits its width and `p-6` adds space around it.

The `<>` and `</>` are a fragment. They wrap two elements into one, because `return` can only give back one.

**Check:**

- The NavBar shows at `/`, `/about` and `/banana`.
- Clicking About changes the page without a reload.
- All four Cypress tests pass.

### 2.12 Save your work with Git

From the project root, see whether Git is already set up:

```sh
git status
```

If it says `not a git repository`, run this once:

```sh
git init
```

Then save your work:

```sh
git add .
git commit -m "Add about, 404 and navbar with tests"
```

**What this does:**

- `git add .` picks up every changed file in the project.
- `git commit -m "..."` saves them as one snapshot, with a short message saying what you did.
- Nothing goes to GitHub yet. That happens in Lesson 5.

## Lesson 2B: Part II, second half

**Sources:** README Part II. Lecture 2 from 24:57. Curriculum: [useEffect](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/4-react-hooks/2-useEffect-hook/) ("Fetching Pokemon on Component Mount"), [Components and Props](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/5-react-components/1-components-props/) ("Passing Props Down"), [React Router Pages](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/7-intro-to-react-router/2-adding-router-pages/) ("Adding an ErrorPage"). Response fields: [Rick and Morty API docs](https://rickandmortyapi.com/documentation/).

**Before you start:** Terminal 1 is running `npm run dev`. Terminal 2 is in the project root.

**The fetching pattern.** You will use it on three pages:

1. State starts empty.
2. `useEffect` asks the API for data after the page first shows.
3. Saving the answer in state makes React draw the page again, now with data.

### 2.13 Show an API fact on AboutPage

The README suggests using the API here. It is also the smallest possible fetch, so it is good practice.

**Edit** `cypress/e2e/navigation.cy.js`. Paste this test on a new line directly above the final `})`:

```js
  it('shows the episode count from the API', () => {
    cy.visit('/about')
    cy.get('#episode-count').should('contain', 'Episodes')
  })
```

**What the test checks:** the About page shows an element with `id="episode-count"` that contains the word "Episodes". It appears only after the API answers.

**Don't run this yet.** It would fail, because the page doesn't have that element until you replace it below.

**Replace** `src/pages/AboutPage.jsx`.

**Full contents of `src/pages/AboutPage.jsx`:**

```jsx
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
      {/* Curriculum version (ternary):
          {error ? <p>{error}</p> : ''}
          {episodeCount ? <p id="episode-count">Episodes: {episodeCount}</p> : ''} */}
      {error && <p>{error}</p>}
      {episodeCount && <p id="episode-count">Episodes: {episodeCount}</p>}
    </Card>
  )
}

export default AboutPage
```

- `.then` runs when the answer arrives. `.catch` runs if the request fails.
- `[]` means the effect runs when the page opens, not on every redraw.
- `ignore` throws away an answer that arrives after you have left the page.
- `{episodeCount && ...}` shows the paragraph only once there is a count.

The lecture writes the same thing with `async` and `await`. This guide uses `.then` because the useEffect lesson does.

**Check:** `http://localhost:5173/about` shows the episode count.

### 2.14 Write the characters test

**Create** `cypress/e2e/characters.cy.js`. From the project root:

```sh
touch cypress/e2e/characters.cy.js
```

**Full contents of `cypress/e2e/characters.cy.js`:**

```js
describe('characters', () => {
  beforeEach(() => {
    cy.visit('/characters')
  })

  it('shows a card with an image and information', () => {
    cy.get('.character-card').should('have.length', 20)
    // Curriculum version:
    // cy.get('.character-card img').should('have.attr', 'src')
    cy.get('.character-card').first().find('img').should('have.attr', 'src')
    cy.get('.character-card').first().should('contain', 'Rick Sanchez')
  })
})
```

**What the test checks:** the Characters page shows 20 cards, and the first one has a picture and the name Rick Sanchez. `beforeEach` runs before every test in the group, so each one starts on `/characters`.

**Don't run this yet.** It would fail, because the Characters page doesn't exist until step 2.17. You run it in step 2.20.

### 2.15 Create the CharacterCard component

**Create** two files in a new folder, `src/components/CharacterCard`. From the project root:

```sh
mkdir -p src/components/CharacterCard
touch src/components/CharacterCard/CharacterCard.jsx
touch src/components/CharacterCard/index.js
```

**Full contents of `src/components/CharacterCard/CharacterCard.jsx`:**

```jsx
import Card from 'react-bootstrap/Card'

function CharacterCard({ character }) {
  return (
    <Card className="character-card">
      <Card.Img variant="top" src={character.image} alt={character.name} />
      <Card.Body>
        <Card.Title>{character.name}</Card.Title>
        <Card.Text>
          {character.status} · {character.species}
        </Card.Text>
      </Card.Body>
    </Card>
  )
}

export default CharacterCard
```

**Full contents of `src/components/CharacterCard/index.js`:**

```js
export { default } from './CharacterCard.jsx'
```

`{ character }` is a **prop**: a value the page hands to the card. The same card works for every character.

**Careful with class names.** Bootstrap and Tailwind sometimes use the same name for different things. `h-100` means "full height" in Bootstrap but "400 pixels" in Tailwind, and Tailwind wins in this project. The `character-card` class has no styling. It only gives the tests a name to look for.

### 2.16 Create CharactersPage

This first version shows one page of results. You add the buttons in 2.18.

**Create** `src/pages/CharactersPage.jsx`. From the project root:

```sh
touch src/pages/CharactersPage.jsx
```

**Full contents of `src/pages/CharactersPage.jsx`:**

```jsx
import axios from 'axios'
import { useEffect, useState } from 'react'
import Spinner from 'react-bootstrap/Spinner'
import CharacterCard from '../components/CharacterCard'

function CharactersPage() {
  const [characters, setCharacters] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    axios
      .get('https://rickandmortyapi.com/api/character')
      .then((response) => {
        if (!ignore) setCharacters(response.data.results)
      })
      .catch(() => {
        if (!ignore) setError('Could not load characters. Wait a minute, then refresh.')
      })

    return () => {
      ignore = true
    }
  }, [])

  if (error) return <p>{error}</p>
  if (characters.length === 0) return <Spinner animation="border" aria-label="Loading" />

  return (
    <>
      <h1>Characters</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </>
  )
}

export default CharactersPage
```

**What the user sees:** an error message if the request failed, a spinner while the data is loading, or the cards once it arrives. `error` is checked first. Otherwise the spinner would never stop after a failed request.

- The API sends back `info` (page details) and `results` (the characters).
- `.map` turns each character into a card. `key` helps React tell the cards apart.

### 2.17 Add the route and the link

**Replace** `src/router.jsx`.

**Full contents of `src/router.jsx`:**

```jsx
import { createBrowserRouter } from 'react-router'
import App from './App.jsx'
import AboutPage from './pages/AboutPage.jsx'
import CharactersPage from './pages/CharactersPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFound from './pages/NotFound.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'characters', element: <CharactersPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
```

**What this does:** the new `characters` route shows `CharactersPage` at `/characters`.

**Replace** `src/components/NavBar/NavBar.jsx`. It has one new link.

**Full contents of `src/components/NavBar/NavBar.jsx`:**

```jsx
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import { Link } from 'react-router'

function NavBar() {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container className="flex-wrap">
        <Navbar.Brand as={Link} to="/">Rick and Morty</Navbar.Brand>
        <Nav className="flex-wrap">
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/about">About</Nav.Link>
          <Nav.Link as={Link} to="/characters">Characters</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default NavBar
```

`flex-wrap` lets the links move to a second line on a narrow phone.

**Check:** click Characters. You see 20 cards, and the characters test passes.

### 2.18 Add pagination

The API sends 20 characters at a time. `info.next` and `info.prev` hold the URLs of the neighboring pages, or `null` when there isn't one. Lecture 2 explains this at 43:36.

**Edit** `cypress/e2e/characters.cy.js`. Paste this test on a new line directly above the final `})`:

```js
  it('loads the next and previous pages of results', () => {
    cy.contains('button', 'Previous').should('be.disabled')
    cy.contains('button', 'Next').click()
    cy.contains('.character-card', 'Rick Sanchez').should('not.exist')
    cy.contains('button', 'Previous').click()
    cy.contains('.character-card', 'Rick Sanchez').should('be.visible')
  })
```

**What the test checks:**

1. On the first page, Previous is turned off.
2. After clicking Next, Rick Sanchez is gone, so the characters changed.
3. After clicking Previous, he is back.

**Don't run this yet.** It would fail, because the buttons don't exist until you replace the page below. You run it in step 2.20.

**Replace** `src/pages/CharactersPage.jsx`.

**Full contents of `src/pages/CharactersPage.jsx`:**

```jsx
import axios from 'axios'
import { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button'
import Spinner from 'react-bootstrap/Spinner'
import CharacterCard from '../components/CharacterCard'

function CharactersPage() {
  const [currentUrl, setCurrentUrl] = useState('https://rickandmortyapi.com/api/character')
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
          setPrevious(response.data.info.prev)
        }
      })
      .catch(() => {
        if (!ignore) setError('Could not load characters. Wait a minute, then refresh.')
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
```

**What this does:**

- `currentUrl` is the address the page asks for. It starts at the first page of results.
- `next` and `previous` save the addresses the API sends back.
- `disabled={!next}` turns the button off when there is no next page.
- Clicking a button puts the new address in `currentUrl`.

`[currentUrl]` is what makes the buttons work. Clicking Next changes `currentUrl`, so the effect runs again and asks for the new page.

**Check:** Previous is gray on the first page. Next shows different characters. If you click very fast, the API may refuse requests for a short time, as it did in the lecture at 53:18.

### 2.19 Add the error page

NotFound handles a URL that doesn't exist. ErrorPage handles a page that crashes. Lecture 2 compares them at 15:03.

**Create** `src/pages/ErrorPage.jsx`. From the project root:

```sh
touch src/pages/ErrorPage.jsx
```

**Full contents of `src/pages/ErrorPage.jsx`:**

```jsx
import Card from 'react-bootstrap/Card'
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

function ErrorPage() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error.message

  return (
    <Card body>
      <h1>Something went wrong</h1>
      <p>{message}</p>
      <Link to="/">Portal back home</Link>
    </Card>
  )
}

export default ErrorPage
```

**What this does:**

- `useRouteError()` gives you the error that caused the crash.
- `isRouteErrorResponse(error)` asks whether it came from the router. If so, the page shows its status, such as 404. Otherwise it shows the error's own message.

**Replace** `src/router.jsx`.

**Full contents of `src/router.jsx`:**

```jsx
import { createBrowserRouter } from 'react-router'
import App from './App.jsx'
import AboutPage from './pages/AboutPage.jsx'
import CharactersPage from './pages/CharactersPage.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFound from './pages/NotFound.jsx'

const router = createBrowserRouter([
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
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
])

export default router
```

The new route in the middle has no `path`, so no URL changes. It sits below `App`, so a crash replaces only the page and the NavBar stays. The lecture puts `errorElement` on the top route, which would hide the NavBar too. The curriculum puts it here.

**Check:** in `src/pages/AboutPage.jsx`, add this as the first line inside `function AboutPage() {`:

```js
throw new Error('Portal gun jammed')
```

Visit `http://localhost:5173/about`. You see "Something went wrong" under the NavBar. **Now delete that line and save.**

### 2.20 Test and save

Run one test file at a time, because the API blocks you for a short while if it gets too many requests. Leave Terminal 1 running `npm run dev`. In Terminal 2, from the project root (press `Ctrl+C` first if Cypress is still open there):

```sh
npx cypress run --spec cypress/e2e/navigation.cy.js
```

Expect 5 passing.

Wait two minutes, then run:

```sh
npx cypress run --spec cypress/e2e/characters.cy.js
```

Expect 2 passing.

If a test fails, open its picture in `cypress/screenshots`. If the page says "Could not load", or a details page says "Character not found" for a character that exists, the API probably blocked you. Wait two minutes and run that file again. If the same test keeps getting blocked, save your work and go on. Step 4.9 fixes it by adding pauses. If the page shows anything else, check your code against the step.

**Check:** all 7 tests have passed, counting every file. They don't have to pass in the same run. Then save your work:

```sh
git add .
git commit -m "Finish Part II: characters, pagination and error page"
```

**Part II is complete.**

## Lesson 3: Part III

**Sources:** README Part III. Curriculum: [useParams and useNavigate](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/8-react-router-hooks/1-useParams-useNav/).

**Before you start:** Terminal 1 is running `npm run dev`. Terminal 2 is in the project root.

### 3.1 Write the tests

**Create** `cypress/e2e/details.cy.js`. From the project root:

```sh
touch cypress/e2e/details.cy.js
```

**Full contents of `cypress/e2e/details.cy.js`:**

```js
describe('character details', () => {
  it('shows the character named by the id in the URL', () => {
    cy.visit('/characters/2')
    cy.contains('h1', 'Morty Smith').should('be.visible')
    cy.contains('li', 'Species: Human').should('be.visible')
  })

  it('shows an error for a character that does not exist', () => {
    cy.visit('/characters/999999')
    cy.contains('Character not found').should('be.visible')
  })

  it('opens from a card and goes back', () => {
    cy.visit('/characters')
    cy.get('.character-card').first().contains('a', 'Details').click()
    cy.location('pathname').should('eq', '/characters/1')
    cy.contains('button', 'Back').click()
    cy.location('pathname').should('eq', '/characters')
  })

  it('goes home when there is no earlier page', () => {
    cy.visit('/characters/2')
    cy.contains('button', 'Back').click()
    cy.location('pathname').should('eq', '/')
  })
})
```

**What the tests check:**

1. `/characters/2` shows Morty Smith and his species.
2. A character that doesn't exist shows an error message.
3. Clicking Details on a card opens that character, and Back returns to the list.
4. If you open a details page directly, Back takes you to the home page.

**Don't run these yet.** All four would fail, because the details page and the Back button don't exist. You run them in step 3.6.

### 3.2 Create CharacterDetailsPage

**Create** `src/pages/CharacterDetailsPage.jsx`. From the project root:

```sh
touch src/pages/CharacterDetailsPage.jsx
```

**Full contents of `src/pages/CharacterDetailsPage.jsx`:**

```jsx
import axios from 'axios'
import { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card'
import Spinner from 'react-bootstrap/Spinner'
import { Link, useParams } from 'react-router'

function CharacterDetailsPage() {
  const { id } = useParams()
  const [character, setCharacter] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    axios
      .get(`https://rickandmortyapi.com/api/character/${id}`)
      .then((response) => {
        if (!ignore) {
          setCharacter(response.data)
          setError('')
        }
      })
      .catch(() => {
        if (!ignore) setError('Character not found')
      })

    return () => {
      ignore = true
    }
  }, [id])

  if (error) {
    return (
      <>
        <p>{error}</p>
        <Link to="/characters">See all characters</Link>
      </>
    )
  }
  if (!character) return <Spinner animation="border" aria-label="Loading" />

  // Curriculum version: delete this line and use the .map version in the list below.
  const episodes = character.episode.map((url) => url.split('/').at(-1))

  return (
    <Card className="mx-auto max-w-md">
      <Card.Img variant="top" src={character.image} alt={character.name} />
      <Card.Body>
        <h1>{character.name}</h1>
        <ul>
          <li>ID: {character.id}</li>
          <li>Status: {character.status}</li>
          <li>Species: {character.species}</li>
          {/* Curriculum version (ternary):
              <li>Type: {character.type ? character.type : 'none listed'}</li> */}
          <li>Type: {character.type || 'none listed'}</li>
          <li>Gender: {character.gender}</li>
          <li>Origin: {character.origin.name}</li>
          <li>Location: {character.location.name}</li>
          {/* Curriculum version (one list item for each episode, showing its full URL):
              {character.episode.map((url) => <li key={url}>Episode: {url}</li>)} */}
          <li>Episodes: {episodes.join(', ')}</li>
          {/* Simpler version (shows the date exactly as the API sends it):
              <li>Added: {character.created}</li> */}
          <li>Added: {new Date(character.created).toLocaleDateString()}</li>
        </ul>
      </Card.Body>
    </Card>
  )
}

export default CharacterDetailsPage
```

**What this does:** it asks the API for one character and lists everything about them. Like the Characters page, it shows an error, a spinner or the data.

- `useParams()` reads the changing part of the URL. At `/characters/2`, `id` is `'2'`.
- `[id]` makes the effect run again when the URL names a different character.
- `origin` and `location` are objects, so you show their `.name`.
- `episode` is a list of URLs. `.split('/').at(-1)` keeps only the number at the end of each one.

### 3.3 Add the dynamic route

**Edit** `src/router.jsx`. Add this import below the `AboutPage` import:

```js
import CharacterDetailsPage from './pages/CharacterDetailsPage.jsx'
```

Then add this route directly below the `characters` route:

```js
          { path: 'characters/:id', element: <CharacterDetailsPage /> },
```

`:id` is a blank that matches any value.

**Check:** `http://localhost:5173/characters/2` shows Morty Smith.

### 3.4 Link each card to its details

**Replace** `src/components/CharacterCard/CharacterCard.jsx`.

**Full contents of `src/components/CharacterCard/CharacterCard.jsx`:**

```jsx
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Stack from 'react-bootstrap/Stack'
import { Link } from 'react-router'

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
        </Stack>
      </Card.Body>
    </Card>
  )
}

export default CharacterCard
```

**What this does:**

- `` to={`/characters/${character.id}`} `` builds each card's own link. Rick's card goes to `/characters/1`.
- `Stack` lines buttons up in a row. There's only one now, and the favorite button joins it in Lesson 4.

### 3.5 Add a Back button with useNavigate

**Create** two files in a new folder, `src/components/BackButton`. From the project root:

```sh
mkdir -p src/components/BackButton
touch src/components/BackButton/BackButton.jsx
touch src/components/BackButton/index.js
```

**Full contents of `src/components/BackButton/BackButton.jsx`:**

```jsx
import Button from 'react-bootstrap/Button'
import { useLocation, useNavigate } from 'react-router'

function BackButton() {
  const navigate = useNavigate()
  const location = useLocation()

  // Curriculum version (ternary):
  // const handleClick = () => (location.key === 'default' ? navigate('/') : navigate(-1))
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
```

**Full contents of `src/components/BackButton/index.js`:**

```js
export { default } from './BackButton.jsx'
```

- `navigate(-1)` goes back one page.
- `location.key` is `'default'` when this is the first page opened, so there is nothing to go back to. The button goes home instead.
- Use `Link` when a click just goes somewhere. Use `useNavigate` when your code must decide something first.

**Replace** `src/components/NavBar/NavBar.jsx`.

**Full contents of `src/components/NavBar/NavBar.jsx`:**

```jsx
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import { Link } from 'react-router'
import BackButton from '../BackButton'

function NavBar() {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container className="flex-wrap">
        <Navbar.Brand as={Link} to="/">Rick and Morty</Navbar.Brand>
        <Nav className="flex-wrap align-items-center">
          <BackButton />
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/about">About</Nav.Link>
          <Nav.Link as={Link} to="/characters">Characters</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default NavBar
```

**What this does:** `<BackButton />` is in the NavBar, so it's available on every page.

### 3.6 Test and save

Run one test file at a time, because the API blocks you for a short while if it gets too many requests. Leave Terminal 1 running `npm run dev`. In Terminal 2, from the project root (press `Ctrl+C` first if Cypress is still open there):

```sh
npx cypress run --spec cypress/e2e/navigation.cy.js
```

Expect 5 passing.

Wait two minutes, then run:

```sh
npx cypress run --spec cypress/e2e/characters.cy.js
```

Expect 2 passing.

Wait two minutes, then run:

```sh
npx cypress run --spec cypress/e2e/details.cy.js
```

Expect 4 passing.

If a test fails, open its picture in `cypress/screenshots`. If the page says "Could not load", or a details page says "Character not found" for a character that exists, the API probably blocked you. Wait two minutes and run that file again. If the same test keeps getting blocked, save your work and go on. Step 4.9 fixes it by adding pauses. If the page shows anything else, check your code against the step.

**Check:** all 11 tests have passed, counting every file. They don't have to pass in the same run. Then save your work:

```sh
git add .
git commit -m "Finish Part III: character details and back button"
```

**Part III is complete.**

## Lesson 4: Part IV

**Sources:** README Part IV. Curriculum: [useOutletContext](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/8-react-router-hooks/2-useOutletContext/) ("Passing down the Context" uses this same favorites example) and [useState](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/4-react-hooks/1-useState-hook/) (adding with spread, removing with `filter`).

**Before you start:** Terminal 1 is running `npm run dev`. Terminal 2 is in the project root.

**Big idea:** a page forgets its state when you leave it. `App` never leaves the screen, so favorites live there. `App` shares them through the outlet, and any component below reads them with `useOutletContext()`.

### 4.1 Write the tests

**Create** `cypress/e2e/favorites.cy.js`. From the project root:

```sh
touch cypress/e2e/favorites.cy.js
```

**Full contents of `cypress/e2e/favorites.cy.js`:**

```js
const addFavorite = (index) => {
  cy.get('.character-card').eq(index).contains('button', 'Add favorite').click()
}

const openFavorites = () => {
  cy.get('nav').contains('a', 'Favorites').click()
}

describe('favorites', () => {
  beforeEach(() => {
    // Give the API a rest between tests so it doesn't block us.
    cy.wait(30000)
    cy.visit('/characters')
    cy.get('.character-card').should('have.length', 20)
  })

  it('shows all four favorites on the favorites page', () => {
    addFavorite(0)
    addFavorite(1)
    addFavorite(2)
    addFavorite(3)
    openFavorites()
    cy.location('pathname').should('eq', '/favorites')
    cy.get('.character-card').should('have.length', 4)
  })

  it('does not allow a fifth favorite', () => {
    addFavorite(0)
    addFavorite(1)
    addFavorite(2)
    addFavorite(3)
    cy.get('.character-card').eq(4).contains('button', 'Favorites full').should('be.disabled')
  })

  it('frees a spot when a favorite is removed', () => {
    addFavorite(0)
    addFavorite(1)
    addFavorite(2)
    addFavorite(3)
    cy.get('.character-card').eq(0).contains('button', 'Remove favorite').click()
    addFavorite(4)
    cy.get('.character-card').eq(4).contains('button', 'Remove favorite').should('be.visible')
  })

  it('removes a favorite from the favorites page', () => {
    addFavorite(0)
    openFavorites()
    cy.contains('button', 'Remove favorite').click()
    cy.contains('No favorites yet').should('be.visible')
  })

  it('returns to the same page of results after opening a character', () => {
    cy.contains('button', 'Next').click()
    cy.contains('.character-card', 'Rick Sanchez').should('not.exist')
    cy.wait(30000)
    cy.get('.character-card').first().contains('a', 'Details').click()
    cy.location('pathname').should('eq', '/characters/21')
    // This test loads several pages, so the API needs extra rests.
    cy.wait(30000)
    cy.contains('button', 'Back').click()
    cy.get('.character-card').should('have.length', 20)
    cy.contains('.character-card', 'Rick Sanchez').should('not.exist')
  })
})
```

**What the tests check:**

1. Four characters you add all show on the Favorites page.
2. After four, the next card's button is turned off and says "Favorites full".
3. Removing one frees a spot, so you can add another.
4. You can remove a favorite from the Favorites page, and an empty page says "No favorites yet".
5. If you open a character from the second page of results, Back returns you to the second page.

`addFavorite` and `openFavorites` are small helper functions, so the tests don't repeat the same clicks. `.eq(0)` means the first card, because counting starts at 0.

`beforeEach` runs before every test here. It pauses for 30 seconds with `cy.wait(30000)`, then opens the Characters page. The pause gives the API a rest, because it blocks you for a short while after too many quick requests. The last test loads several pages, so it has two more pauses.

**Don't run these yet.** All five would fail, because favorites don't exist. You run them in step 4.8.

These tests click the Favorites link instead of visiting `/favorites`. A visit reloads the app, which empties the favorites.

### 4.2 Keep favorites in App

**Replace** `src/App.jsx`.

**Full contents of `src/App.jsx`:**

```jsx
import { useState } from 'react'
import { Outlet } from 'react-router'
import NavBar from './components/NavBar'

function App() {
  const [favorites, setFavorites] = useState([])

  return (
    <>
      <NavBar />
      <main className="mx-auto max-w-6xl p-6">
        <Outlet context={{ favorites, setFavorites }} />
      </main>
    </>
  )
}

export default App
```

**What this does:**

- `useState([])` starts the favorites as an empty list.
- `context={{ favorites, setFavorites }}` shares the list, and the function that changes it, with every page in the outlet.

### 4.3 Create the FavoriteButton component

**Create** two files in a new folder, `src/components/FavoriteButton`. From the project root:

```sh
mkdir -p src/components/FavoriteButton
touch src/components/FavoriteButton/FavoriteButton.jsx
touch src/components/FavoriteButton/index.js
```

**Full contents of `src/components/FavoriteButton/FavoriteButton.jsx`:**

```jsx
import Button from 'react-bootstrap/Button'
import { useOutletContext } from 'react-router'

const MAX_FAVORITES = 4

function FavoriteButton({ character }) {
  const { favorites, setFavorites } = useOutletContext()

  const isFavorite = favorites.some((favorite) => favorite.id === character.id)
  const isFull = favorites.length >= MAX_FAVORITES

  const addFavorite = () => {
    // Curriculum version (updater form):
    // setFavorites((list) => [...list, character])
    setFavorites([...favorites, character])
  }

  const removeFavorite = () => {
    // Curriculum version (updater form):
    // setFavorites((list) => list.filter((favorite) => favorite.id !== character.id))
    setFavorites(favorites.filter((favorite) => favorite.id !== character.id))
  }

  if (isFavorite) {
    return (
      <Button variant="danger" onClick={removeFavorite}>
        Remove favorite
      </Button>
    )
  }

  return (
    <Button variant="success" disabled={isFull} onClick={addFavorite}>
      {isFull ? 'Favorites full' : 'Add favorite'}
    </Button>
  )
}

export default FavoriteButton
```

**Full contents of `src/components/FavoriteButton/index.js`:**

```js
export { default } from './FavoriteButton.jsx'
```

- `.some` answers "is this character already in the list?"
- `[...favorites, character]` makes a new list with one more character.
- `.filter` makes a new list without this character.
- Don't use `favorites.push(...)`. It changes the old list, and React may not notice.

### 4.4 Put the button on the cards and the details page

**Edit** `src/components/CharacterCard/CharacterCard.jsx`. Add this import below the `Link` import:

```js
import FavoriteButton from '../FavoriteButton'
```

Then add this line directly above `</Stack>`:

```jsx
          <FavoriteButton character={character} />
```

**Edit** `src/pages/CharacterDetailsPage.jsx`. Add this import below the `Link, useParams` import:

```js
import FavoriteButton from '../components/FavoriteButton'
```

**What this does:** this import and the line you add next put the same button in a second place. `character={character}` tells the button which character it belongs to.

Then add this line directly below `</ul>`:

```jsx
        <FavoriteButton character={character} />
```

**Check:** add four favorites on the Characters page. The other buttons turn gray and say "Favorites full".

### 4.5 Create FavoriteCharactersPage

**Create** `src/pages/FavoriteCharactersPage.jsx`. From the project root:

```sh
touch src/pages/FavoriteCharactersPage.jsx
```

**Full contents of `src/pages/FavoriteCharactersPage.jsx`:**

```jsx
import { Link, useOutletContext } from 'react-router'
import CharacterCard from '../components/CharacterCard'

function FavoriteCharactersPage() {
  const { favorites } = useOutletContext()

  return (
    <>
      <h1>Favorites ({favorites.length}/4)</h1>
      {favorites.length === 0 ? (
        <p>
          No favorites yet. <Link to="/characters">Pick some characters</Link>
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {favorites.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </>
  )
}

export default FavoriteCharactersPage
```

**What this does:**

- `favorites.length === 0 ? A : B` means "if the list is empty, show A, otherwise show B".
- It reuses `CharacterCard`, so each favorite already has its Details and Remove buttons.

This page doesn't fetch anything, because `favorites` already holds the whole characters.

### 4.6 Add the route and the link

**Edit** `src/router.jsx`. Add this import below the `ErrorPage` import:

```js
import FavoriteCharactersPage from './pages/FavoriteCharactersPage.jsx'
```

Then add this route directly below the `characters/:id` route:

```js
          { path: 'favorites', element: <FavoriteCharactersPage /> },
```

**What this does:** it shows `FavoriteCharactersPage` at `/favorites`.

**Edit** `src/components/NavBar/NavBar.jsx`. Add this line directly below the Characters link:

```jsx
          <Nav.Link as={Link} to="/favorites">Favorites</Nav.Link>
```

**What this does:** it adds a Favorites link to the NavBar. Using `Link` matters here, because a full reload would empty the favorites.

**Check:** add a favorite, then click Favorites. It is there.

### 4.7 Remember the page of results

This is an improvement, not a README requirement. Right now, if you go to the second page, open a character and click Back, you land on the first page. `CharactersPage` forgot its state when you left. The fix is the same as for favorites, and the curriculum does it too in "Step 4: The Click Count Survives Too".

**Replace** `src/App.jsx`.

**Full contents of `src/App.jsx`:**

```jsx
import { useState } from 'react'
import { Outlet } from 'react-router'
import NavBar from './components/NavBar'

function App() {
  const [favorites, setFavorites] = useState([])
  const [currentUrl, setCurrentUrl] = useState('https://rickandmortyapi.com/api/character')

  return (
    <>
      <NavBar />
      <main className="mx-auto max-w-6xl p-6">
        <Outlet context={{ favorites, setFavorites, currentUrl, setCurrentUrl }} />
      </main>
    </>
  )
}

export default App
```

**What this does:** `App` now remembers `currentUrl` too, and shares it the same way as favorites.

**Edit** `src/pages/CharactersPage.jsx`. Add this import below the `Spinner` import:

```js
import { useOutletContext } from 'react-router'
```

Then find the line that starts with `const [currentUrl, setCurrentUrl]` and change it to:

```js
  const { currentUrl, setCurrentUrl } = useOutletContext()
```

**What this does:** the page now reads `currentUrl` from `App` instead of keeping its own copy, so it survives leaving the page.

### 4.8 Test and save

Run one test file at a time, because the API blocks you for a short while if it gets too many requests. Leave Terminal 1 running `npm run dev`. In Terminal 2, from the project root (press `Ctrl+C` first if Cypress is still open there):

```sh
npx cypress run --spec cypress/e2e/navigation.cy.js
```

Expect 5 passing.

Wait two minutes, then run:

```sh
npx cypress run --spec cypress/e2e/characters.cy.js
```

Expect 2 passing.

Wait two minutes, then run:

```sh
npx cypress run --spec cypress/e2e/details.cy.js
```

Expect 4 passing.

Wait two minutes, then run:

```sh
npx cypress run --spec cypress/e2e/favorites.cy.js
```

Expect 5 passing. This takes about 4 minutes, because the tests pause to give the API a rest. It looks stuck during a pause, and that's normal.

If a test fails, open its picture in `cypress/screenshots`. If the page says "Could not load", or a details page says "Character not found" for a character that exists, the API probably blocked you. Wait two minutes and run that file again. If the page shows anything else, check your code against the step.

**Check:** all 16 tests have passed, counting every file. They don't have to pass in the same run. Then save your work:

```sh
git add .
git commit -m "Finish Part IV: favorites"
```

**Part IV is complete.** Refreshing the browser clears favorites. That is expected, because React state lives in memory and the README doesn't ask you to save them.

### 4.9 Add pauses to the other test files

In Lesson 5, GitHub runs all of your tests in a row. Without pauses, the API would block them. `favorites.cy.js` already has pauses. Now add them to the other three.

`cy.wait(30000)` holds a test for 30 seconds. The curriculum teaches `cy.wait` in [Cypress Assertions](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/3-e2e-testing/2-cypress-assertions/), under "Edge Cases". It warns you not to use it to wait for something to appear, because `should` already retries. Here it has a different job: keeping the number of requests low.

**Replace** `cypress/e2e/characters.cy.js`.

**Full contents of `cypress/e2e/characters.cy.js`:**

```js
describe('characters', () => {
  beforeEach(() => {
    // Give the API a rest so it doesn't block us.
    cy.wait(30000)
    cy.visit('/characters')
  })

  it('shows a card with an image and information', () => {
    cy.get('.character-card').should('have.length', 20)
    // Curriculum version:
    // cy.get('.character-card img').should('have.attr', 'src')
    cy.get('.character-card').first().find('img').should('have.attr', 'src')
    cy.get('.character-card').first().should('contain', 'Rick Sanchez')
  })

  it('loads the next and previous pages of results', () => {
    cy.contains('button', 'Previous').should('be.disabled')
    cy.contains('button', 'Next').click()
    cy.contains('.character-card', 'Rick Sanchez').should('not.exist')
    cy.wait(30000)
    cy.contains('button', 'Previous').click()
    cy.contains('.character-card', 'Rick Sanchez').should('be.visible')
  })
})
```

**What changed:** `beforeEach` now pauses before it opens the page. The second test also pauses before it clicks Previous, because it loads three pages of results.

**Replace** `cypress/e2e/details.cy.js`.

**Full contents of `cypress/e2e/details.cy.js`:**

```js
describe('character details', () => {
  beforeEach(() => {
    // Give the API a rest so it doesn't block us.
    cy.wait(30000)
  })

  it('shows the character named by the id in the URL', () => {
    cy.visit('/characters/2')
    cy.contains('h1', 'Morty Smith').should('be.visible')
    cy.contains('li', 'Species: Human').should('be.visible')
  })

  it('shows an error for a character that does not exist', () => {
    cy.visit('/characters/999999')
    cy.contains('Character not found').should('be.visible')
  })

  it('opens from a card and goes back', () => {
    cy.visit('/characters')
    cy.wait(30000)
    cy.get('.character-card').first().contains('a', 'Details').click()
    cy.location('pathname').should('eq', '/characters/1')
    // Give the API a rest so it doesn't block us.
    cy.wait(30000)
    cy.contains('button', 'Back').click()
    cy.location('pathname').should('eq', '/characters')
  })

  it('goes home when there is no earlier page', () => {
    cy.visit('/characters/2')
    cy.contains('button', 'Back').click()
    cy.location('pathname').should('eq', '/')
  })
})
```

**What changed:** there is a pause before each test. The third test has two more, before the Details click and before the Back click, because it loads three pages.

**Edit** `cypress/e2e/navigation.cy.js`. Only two of its tests need a pause. Find this line:

```js
  it('shows the about page', () => {
```

Add this line directly below it:

```js
    cy.wait(30000)
```

Then find this line:

```js
  it('shows the episode count from the API', () => {
```

Add this line directly below it:

```js
    cy.wait(30000)
```

**What changed:** the other tests in this file use the API little or not at all, so they don't need a pause.

Now you can run every test with one command. Leave Terminal 1 running `npm run dev`. In Terminal 2, from the project root:

```sh
npm run cy:run
```

**Check:** 16 tests pass. This takes about 10 minutes. Then save your work:

```sh
git add .
git commit -m "Pause between tests so the API does not block them"
```

## Lesson 5: Deploy

**Sources:** Curriculum: [GitHub Pages](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/9-ci-cd/1-gh-pages/), then [GitHub Actions](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/9-ci-cd/2-gh-actions/).

**What happens:** you push to GitHub. GitHub builds the app and puts the finished files on a free public website. By the end, it also runs your tests first and refuses to deploy if one fails.

This lesson assumes your GitHub repository is named `rick-and-morty`. If you pick another name, change `rick-and-morty` everywhere it appears in this lesson.

### 5.1 Check your Git setup

First check your Node version. GitHub uses Node 24 in this lesson, so use the same version on your computer:

```sh
node -v
```

If it doesn't start with `v24`, press `Ctrl+C` in Terminal 1 to stop the app. Then, in Terminal 2, from the project root:

```sh
nvm install 24
nvm alias default 24
npm ci
```

- `nvm install 24` downloads Node 24 and switches this terminal to it.
- `nvm alias default 24` makes new terminals use it too.
- `npm ci` reinstalls the project's packages, exactly as listed in `package-lock.json`.

Close both terminals and open two new ones in the project root. Run `node -v` in each to check. Then start the app again in Terminal 1 with `npm run dev`.

Next, check Git. From the project root:

```sh
git rev-parse --show-toplevel
git status
git remote -v
```

- The first command must print a path that ends in your project root, `rick-and-morty`. If it prints a folder above it, use "If your repository starts one folder too high" below, because GitHub only reads workflows from the top of a repository.
- The second should say `nothing to commit`. If it doesn't, commit your work.
- The third should print nothing. If it prints an address, the project is already connected to a GitHub repository.

**If your repository starts one folder too high:** do this only if that outer folder's repository holds nothing but this project. From the project root:

```sh
mv ../.git .
git add -A
git commit -m "Move project to the top of the repository"
```

- `.git` is the hidden folder where Git keeps your history. `mv ../.git .` moves it from the folder above into the project root, so the repository now starts here.
- `git add -A` records the new location of every file. Your code and your earlier commits stay as they were.

Run `git rev-parse --show-toplevel` again. It should now end in `rick-and-morty`.

Make sure your branch is named `main`:

```sh
git branch -M main
```

### 5.2 Use the hash router in the built app

GitHub Pages only serves files. If someone refreshes `/about`, it looks for a file called `about` and shows a 404. The hash router puts the page after a `#`, as in `/#/about`, and GitHub Pages ignores everything after the `#`. Your app keeps normal URLs while you develop.

**Edit** `src/router.jsx`. Change the first line to:

```js
import { createBrowserRouter, createHashRouter } from 'react-router'
```

Find this line:

```js
const router = createBrowserRouter([
```

Change it to these four lines:

```js
// GitHub Pages can't send every path to index.html, so the built app uses #/about.
const createRouter = import.meta.env.PROD ? createHashRouter : createBrowserRouter

const router = createRouter([
```

**What this does:** `import.meta.env.PROD` is `true` only in the built app. So the built app uses the hash router, and `npm run dev` keeps the browser router.

### 5.3 Set the base path

Your site will live at `https://YOUR-USERNAME.github.io/rick-and-morty/`, so the built app must look for its files under `/rick-and-morty/`.

**Replace** `vite.config.js` in the project root.

**Full contents of `vite.config.js`:**

```js
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  // Must match your GitHub repository name, with a slash on both sides.
  base: mode === 'production' ? '/rick-and-morty/' : '/',
  plugins: [react(), tailwindcss()],
}))
```

**What this does:** `mode` is `'production'` when you build and preview, so `base` is `/rick-and-morty/` there. While you develop, it stays `/`.

### 5.4 Try the built app on your computer

In Terminal 2, from the project root:

```sh
npm run build
npm run preview
```

**Check:** open `http://localhost:4173/rick-and-morty/`. Click About. The address ends in `#/about`. Refresh, and the page still loads. Press `Ctrl+C` in Terminal 2 to stop.

Save your work:

```sh
git add .
git commit -m "Prepare for GitHub Pages"
```

### 5.5 Create the GitHub repository

1. In your browser, go to `https://github.com/new`.
2. For the repository name, type `rick-and-morty`.
3. Choose **Public**. GitHub Pages needs a paid plan for private repositories.
4. Leave the README, .gitignore and license options off, because your project already has files.
5. Click **Create repository**.

GitHub shows the address of your new repository. Copy it in the same style (HTTPS or SSH) that you use for your other projects. Then, from the project root, replace `YOUR-REPO-ADDRESS` with it:

```sh
git remote add origin YOUR-REPO-ADDRESS
git push -u origin main
```

**Check:** refresh the repository page. Your files are there.

### 5.6 Turn on GitHub Pages

Do this before the next step, or the first deploy fails.

1. On your repository's page, click **Settings**.
2. In the left menu, click **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

### 5.7 Create the deploy workflow

**Create** `.github/workflows/deploy.yml`. The `.github` folder goes in the project root, and its name starts with a dot. From the project root:

```sh
mkdir -p .github/workflows
touch .github/workflows/deploy.yml
```

Spaces matter in this file. Paste it exactly.

**Full contents of `.github/workflows/deploy.yml`:**

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v5
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v5
```

**What this does:**

- `on` says when to run: on every push to `main`, or when you start it yourself (`workflow_dispatch`).
- `permissions` lets the workflow read your code and publish to Pages.
- `concurrency` makes deploys wait their turn instead of running at the same time.
- `steps` run in order: get your code, set up Node 24, install packages (`npm ci`), build the app, upload the `dist` folder and publish it.

### 5.8 Deploy

From the project root:

```sh
git add .
git commit -m "Add deploy workflow"
git push origin main
```

1. On your repository's page, click the **Actions** tab.
2. Click the newest run and wait for a green check mark.
3. Open `https://YOUR-USERNAME.github.io/rick-and-morty/`, using your GitHub username.

**Check:** your app loads. Go to About and refresh. It still works.

If the **Actions** tab says "Get started with GitHub Actions", GitHub can't find your workflow. On your repository's main page, `.github` and `package.json` must be in the first list of files, not inside another folder. If they aren't, use the fix in step 5.1, then run `git push origin main`.

If the deploy step fails, check 5.6, then click **Re-run jobs** on the failed run.

**Your app is live.** The next steps make GitHub test it before every deploy.

### 5.9 Add a test for the built app

**Create** `cypress/e2e-prod/smoke.cy.js`. It has its own folder so your normal test run skips it. From the project root:

```sh
mkdir -p cypress/e2e-prod
touch cypress/e2e-prod/smoke.cy.js
```

**Full contents of `cypress/e2e-prod/smoke.cy.js`:**

```js
describe('built site', () => {
  beforeEach(() => {
    // Give the API a rest so it doesn't block us.
    cy.wait(30000)
  })

  it('opens a page from its address and survives a refresh', () => {
    cy.visit('/#/about')
    cy.contains('h1', 'About the show').should('be.visible')
    cy.reload()
    cy.contains('h1', 'About the show').should('be.visible')
  })

  it('opens a character from its address', () => {
    cy.visit('/#/characters/2')
    cy.contains('h1', 'Morty Smith').should('be.visible')
  })
})
```

**What the tests check:**

1. Opening the About page by its address works, and it still works after a refresh.
2. Opening a character by its address works.

These use `/#/` addresses because the built app uses the hash router.

**Don't run these on your computer.** GitHub runs them for you after step 5.10.

### 5.10 Replace the workflow with one that tests first

**Delete** the old workflow. From the project root:

```sh
git rm .github/workflows/deploy.yml
```

**Create** `.github/workflows/ci-cd.yml`. Git may have removed the empty folder, so make it again. From the project root:

```sh
mkdir -p .github/workflows
touch .github/workflows/ci-cd.yml
```

**Full contents of `.github/workflows/ci-cd.yml`:**

```yaml
name: CI/CD

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

jobs:
  cypress-run:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run build
      - name: Cypress (dev server)
        uses: cypress-io/github-action@v7
        with:
          install: false
          start: npm run dev
          wait-on: 'http://localhost:5173/'
      - name: Cypress (built site)
        uses: cypress-io/github-action@v7
        with:
          install: false
          start: npm run preview
          wait-on: 'http://localhost:4173/rick-and-morty/'
          config: baseUrl=http://localhost:4173/rick-and-morty/,specPattern=cypress/e2e-prod/**/*.cy.js
      - name: Save dist/ for GitHub Pages
        if: github.event_name == 'push'
        uses: actions/upload-pages-artifact@v5
        with:
          path: dist

  deploy:
    needs: cypress-run
    if: github.event_name == 'push'
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    concurrency:
      group: pages
      cancel-in-progress: false
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

**What this does:**

- `cypress-run` is the first job. It checks your code with `npm run lint`, builds the app, runs your tests, then runs the two built-site tests.
- `deploy` is the second job. It publishes the site.
- `pull_request` runs the tests on proposed changes too, but `if: github.event_name == 'push'` means only a push to `main` can deploy.

`needs: cypress-run` means the deploy waits for the tests and is skipped if one fails.

First make sure the lint check passes on your computer. From the project root:

```sh
npm run lint
```

Then push:

```sh
git add .
git commit -m "Test before deploying"
git push origin main
```

**Check:** in the **Actions** tab, `cypress-run` turns green after roughly 10 to 15 minutes, then `deploy` turns green. Your live site still works.

**If `cypress-run` fails:** click the failed run, then `cypress-run`, and read the error. GitHub runs all the tests in a row against the real API. The pauses from step 4.9 should prevent a block, but one can still happen. A run takes roughly 10 to 15 minutes because of the pauses. If the failing test needs API data and it passed on your computer, wait a few minutes. Then run the failed part again:

1. In the **Actions** tab, click the name of the failed run to open its page. Wait until the run has finished.
2. In the upper-right corner of that page, click **Re-run jobs**. A small menu opens under the button.
3. In that menu, click **Re-run failed jobs**.
4. A box opens. Click its **Re-run jobs** button to confirm.

`deploy` runs again too, because it waits for `cypress-run`.

Your live site keeps its last working version until a run passes.

### 5.11 Protect main

Do this after `cypress-run` has finished once, so GitHub can offer it in the list.

1. On your repository's page, click **Settings**, then **Rulesets**.
2. Click **New ruleset**, then **New branch ruleset**.
3. Type a name, such as `protect main`.
4. Set **Enforcement status** to **Active**.
5. Under **Target branches**, click **Add target**, then **Include default branch**.
6. Check **Require status checks to pass**.
7. Click **Add checks** and choose `cypress-run`.
8. Click **Create**.

From now on GitHub refuses direct pushes to `main`. To make a change, use a branch. From the project root:

```sh
git switch -c my-change
```

Make your change, then:

```sh
git add .
git commit -m "Describe your change"
git push -u origin my-change
```

On GitHub, open a pull request from `my-change` into `main`. When `cypress-run` is green, merge it, and GitHub deploys the new version. Then update your computer:

```sh
git switch main
git pull
```

## Lesson 6: Add a search bar

**Sources:** This feature isn't in the README. It uses ideas from the curriculum: [useState](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/4-react-hooks/1-useState-hook/) ("Applying it to the Input Element"), [Components and Props](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/5-react-components/1-components-props/) and [useParams and useNavigate](https://codeplatoon.github.io/se-curriculum/phase-II/04-Front-End/8-react-router-hooks/1-useParams-useNav/) ("A Login Form That Navigates After Logic"). The `name` search comes from the [API docs](https://rickandmortyapi.com/documentation/).

**Big idea:** the Characters page already shows whatever `currentUrl` points to, and `App` holds `currentUrl`. So the search bar only has to change `currentUrl`, then go to the Characters page. Next and Previous keep working, because the API puts the search in those links too.

```text
SearchBar -> setCurrentUrl (in App) -> CharactersPage asks the API again -> new cards
```

### 6.1 Make a branch

`main` is protected, so new work goes on a branch. In Terminal 2, from the project root:

```sh
git switch main
git pull
git switch -c add-search
```

- `git switch main` and `git pull` make sure you start from the newest version.
- `git switch -c add-search` creates a branch named `add-search` and moves you to it.

Start the app in Terminal 1, from the project root, if it isn't running:

```sh
npm run dev
```

### 6.2 Write the tests

**Create** `cypress/e2e/search.cy.js`. In Terminal 2, from the project root:

```sh
touch cypress/e2e/search.cy.js
```

**Full contents of `cypress/e2e/search.cy.js`:**

```js
describe('search', () => {
  beforeEach(() => {
    // Give the API a rest so it doesn't block us.
    cy.wait(30000)
    cy.visit('/')
  })

  it('finds characters by name from any page', () => {
    cy.get('#character-search').type('morty')
    cy.contains('button', 'Search').click()
    cy.location('pathname').should('eq', '/characters')
    cy.contains('.character-card', 'Morty Smith').should('be.visible')
    cy.contains('.character-card', 'Rick Sanchez').should('not.exist')
  })

  it('shows a message when nobody matches, then recovers', () => {
    cy.get('#character-search').type('zzzzzz')
    cy.contains('button', 'Search').click()
    cy.contains('Could not load characters').should('be.visible')
    cy.get('#character-search').clear()
    cy.contains('button', 'Search').click()
    cy.contains('.character-card', 'Rick Sanchez').should('be.visible')
  })
})
```

**What the tests check:**

1. Searching for "morty" from the home page opens the Characters page. It shows Morty Smith and not Rick Sanchez.
2. Searching for nonsense shows a message. Emptying the box and searching again brings every character back.

`.type()` types into the box, and `.clear()` empties it.

**Don't run these yet.** Both would fail, because the search bar doesn't exist. You run them in step 6.7.

### 6.3 Create the SearchBar component

**Create** two files in a new folder, `src/components/SearchBar`. From the project root:

```sh
mkdir -p src/components/SearchBar
touch src/components/SearchBar/SearchBar.jsx
touch src/components/SearchBar/index.js
```

**Full contents of `src/components/SearchBar/SearchBar.jsx`:**

```jsx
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
```

**Full contents of `src/components/SearchBar/index.js`:**

```js
export { default } from './SearchBar.jsx'
```

**What this does:**

- `searchText` holds what is in the box. `value` shows it, and `onChange` updates it on every key press. React calls this a **controlled input**.
- `handleSubmit` runs when you click Search or press Enter.
- `event.preventDefault()` stops the browser from reloading the page, which is what a form normally does. A reload would also empty your favorites.
- `.trim()` removes spaces from both ends, and `.toLowerCase()` makes the letters lowercase. The useState lesson cleans up its input the same way.
- If there is a name, it searches for it. If the box is empty, it goes back to all characters.
- `navigate('/characters')` opens the results from any page. This needs `useNavigate` and not `Link`, because code has to run first.

### 6.4 Put the search bar in the NavBar

**Replace** `src/components/NavBar/NavBar.jsx`.

**Full contents of `src/components/NavBar/NavBar.jsx`:**

```jsx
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
```

**What changed:** the NavBar receives `setCurrentUrl` as a prop and hands it to `SearchBar`.

### 6.5 Pass setCurrentUrl from App

**Edit** `src/App.jsx`. In the `return`, find this line. If you kept old versions as comments, use the one without `//` in front:

```jsx
      <NavBar />
```

Change it to:

```jsx
      <NavBar setCurrentUrl={setCurrentUrl} />
```

**What this does:** it gives the NavBar the function that changes `currentUrl`.

**Why a prop and not `useOutletContext()`?** That hook only works for components inside `<Outlet />`. The NavBar sits outside it, and `App` renders it directly, so a normal prop is the right tool.

### 6.6 Show a message when nobody matches

**Edit** `src/pages/CharactersPage.jsx`. You make two changes, both inside `useEffect`. If you kept old versions as comments, change the code without `//`.

First, find this line:

```jsx
          setPrevious(response.data.info.prev)
```

Keep that line, and add this one directly below it:

```jsx
          setError('')
```

You should now have both lines, one after the other. If `setPrevious` is missing, the Previous button never turns on.

Then, inside `.catch`, find this line:

```jsx
        if (!ignore) setError('Could not load characters. Wait a minute, then refresh.')
```

Change it to:

```jsx
        if (!ignore) setError('Could not load characters. Try another name, or wait a minute and refresh.')
```

**What this does:**

- `setError('')` clears an old message when a request works. Without it, one failed search would hide every later result.
- `.catch` runs when a request fails. The API treats "nobody has that name" as a failed request, the same way the PokeAPI does for a misspelled name in the Asynchronous Requests lesson. So the new message covers both a name with no matches and a blocked request.

**Check** at `http://localhost:5173/`:

1. Type `morty` and press Enter. You see only Mortys.
2. Click Next. You still see only Mortys.
3. Click About. Your word is still in the box.
4. Search for `zzzzzz`. You see "Could not load characters. Try another name, or wait a minute and refresh."
5. Empty the box and click Search. Every character is back.

**Why does the box remember your word?** The NavBar is part of `App`, and `App` never leaves the screen. So `SearchBar` stays too, and keeps its state.

### 6.7 Test and push

Leave Terminal 1 running `npm run dev`. In Terminal 2, from the project root:

```sh
npx cypress run --spec cypress/e2e/search.cy.js
```

Expect 2 passing in about a minute. GitHub runs all 18 tests for you in a moment, so you don't need to run the rest now.

Save your work and push the branch:

```sh
git add .
git commit -m "Add a search bar to the navbar"
git push -u origin add-search
```

1. On your repository's page on GitHub, click **Compare & pull request**, then **Create pull request**.
2. Wait 10 to 15 minutes for `cypress-run` to turn green. `deploy` shows as skipped, which is normal for a pull request.
3. Click **Merge pull request**, then **Confirm merge**.
4. In the **Actions** tab, wait for the new run on `main`. When `deploy` is green, try the search on your live site.

Then update your computer. From the project root:

```sh
git switch main
git pull
```

## Common errors

| What you see | Likely cause | Fix |
| --- | --- | --- |
| `Missing script` or `Could not read package.json` | The terminal isn't in the project root, or the script wasn't added | Run `ls` and look for `package.json`, then check its `scripts` |
| `Failed to resolve import` | A file is in the wrong folder or its name is spelled differently | Compare with the folder map above. Capital letters matter |
| Blank page | `<Outlet />` is missing from `App` | Add it inside `<main>` |
| A new page shows the 404 | Its route is missing, or uses `index` instead of `path` | `{ path: 'about', ... }` |
| Every Cypress test fails to connect | The app isn't running | Run `npm run dev` in Terminal 1 |
| Cypress says its app or binary is missing | The Cypress download didn't finish | Run `npx cypress install` from the project root |
| Tailwind classes do nothing | Bootstrap is winning | Check for `important` in `src/index.css` |
| The browser doesn't update when you save (WSL) | The project is on the Windows drive | Run `pwd`. If it starts with `/mnt/c`, move the project into your Linux home folder. [Vite explains why](https://vite.dev/config/server-options#server-watch) |
| "Could not load characters" or "Could not load the episode count" | The API probably refused too many quick requests | Wait two minutes, then refresh or run that test file again |
| "Cannot destructure property 'favorites'" | `<Outlet />` in `App` has no `context` | Redo step 4.2 |
| "Objects are not valid as a React child" | You are showing all of `origin` or `location` | Show `.name` |
| The live site is blank | `base` doesn't match the repository name | Redo step 5.3 |
| The live site's deploy step fails | Pages isn't set to GitHub Actions | Redo step 5.6, then click Re-run jobs |
