import { useState } from 'react'
import NavBar from './Components/NavBar.jsx'
import CharactersPage from './pages/CharactersPage.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import NotFound from './pages/NotFound.jsx'
import AboutPage from './pages/AboutPage.jsx'
import './App.css'
import {Outlet} from 'react-router-dom'

function App() {
  const [favorites, setFavorites] = useState([]);
  return (
  <main>
    <NavBar />
    <Outlet context={{ favorites, setFavorites }} />
  </main> 
  )
}

export default App
