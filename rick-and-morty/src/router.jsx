import { createBrowserRouter } from 'react-router-dom';
import App from "./App.jsx";
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import CharactersPage from './pages/CharactersPage.jsx';
import NotFound from './pages/NotFound.jsx';
import CharacterDetailsPage from './pages/CharacterDetailsPage.jsx';
import FavoriteCharactersPage from './pages/FavoriteCharactersPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "characters", element: <CharactersPage /> },
      { path: "characters/:id", element: <CharacterDetailsPage /> },
      { path: "favorites", element: <FavoriteCharactersPage /> },
      { path: "*", element: <NotFound /> },
    ]
  },
]);

export default router;