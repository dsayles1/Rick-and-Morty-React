import { useState, useEffect } from 'react'
import axios from 'axios'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button';
import { useNavigate, useOutletContext } from 'react-router';

function CharactersPage() {
    const [ characters, setCharacters] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const navigate = useNavigate();
    const { favorites, setFavorites } = useOutletContext();
  
function toggleFavorite(character) {
    setFavorites((prevFavorites) => {
        const isFavorite = prevFavorites.some(
            (favorite) => favorite.id === character.id
        );

        if (isFavorite) {
            return prevFavorites.filter(
                (favorite) => favorite.id !== character.id
            );
        }

        if (prevFavorites.length >= 4) {
            return prevFavorites;
        }

        return [...prevFavorites, character];
    });
}    
    
    useEffect (() => {
        async function fetchCharacters() { 
            try {
            const response = await axios.get(
                `https://rickandmortyapi.com/api/character?page=${page}`
    );

    setCharacters(response.data.results);
    setTotalPages(response.data.info.pages);
    console.log(response.data.results);
        } catch (error) {
        console.error('Error fetching characters:', error);
        }
    }
    fetchCharacters();
    }, [page]);     
    return (
  <div>
    <h1>Rick and Morty Characters</h1>

    <p className="text-lg font-bold mb-4">
      Favorites: {favorites.length} / 4
    </p>

    <div className="d-flex flex-wrap gap-3">
      {characters.map((character) => (
        <Card
          key={character.id}
          border={
            character.status === 'Alive'
              ? 'success'
              : character.status === 'Dead'
              ? 'danger'
              : 'secondary'
          }
          style={{ width: '18rem' }}
        >
          <Card.Img
            variant="top"
            src={character.image}
            alt={character.name}
          />

          <Card.Body>
            <Card.Title>{character.name}</Card.Title>

            <Card.Text>
              Status: {character.status}
              <br />
              Species: {character.species}
              <br />
              Gender: {character.gender}
            </Card.Text>
            <Button
                    variant="primary"
                    onClick={() => navigate(`/characters/${character.id}`)}
            >
                    View Details
            </Button>
            <Button
              variant={
                  favorites.some((favorite) => favorite.id === character.id)
                      ? 'danger'
                      : 'success'
              }
              className="ml-2"
              onClick={() => toggleFavorite(character)}
              disabled={
                  favorites.length >= 4 &&
                  !favorites.some((favorite) => favorite.id === character.id)
              }
          >
              {favorites.some((favorite) => favorite.id === character.id)
                  ? 'Remove Favorite'
                  : 'Add Favorite'}
          </Button> 
          </Card.Body>
        </Card>
      ))}
    </div>
    <div className="d-flex justify-content-center gap-3 mt-4 mb-4">
  <Button
    variant="primary"
    onClick={() => setPage(page - 1)}
    disabled={page === 1}
  >
    Previous
  </Button>

  <span>Page {page} of {totalPages}</span>

  <Button
    variant="primary"
    onClick={() => setPage(page + 1)}
    disabled={page >= totalPages}
  >
    Next
  </Button>
</div>
  </div>
);
}

export default CharactersPage