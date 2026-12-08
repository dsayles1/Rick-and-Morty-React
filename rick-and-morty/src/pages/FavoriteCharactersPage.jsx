
import { useOutletContext } from 'react-router';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

function FavoriteCharactersPage() {
    const { favorites, setFavorites } = useOutletContext();

    return (
        <div className="container mt-4">
            <h1 className="text-3xl font-bold mb-4">
                Favorite Characters
            </h1>

            <p className="text-lg font-bold">
                Favorites: {favorites.length} / 4
            </p>

            {favorites.length === 0 && (
                <p className="text-gray-500 text-center mt-4">
                    You have no favorite characters yet.
                </p>
            )}

            <div className="flex flex-wrap gap-4">
                {favorites.map((character) => (
                    <Card
                        key={character.id}
                        border="success"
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
                                variant="danger"
                                className="mt-2"
                                onClick={() => {
                                    setFavorites((prevFavorites) =>
                                        prevFavorites.filter(
                                            (favorite) => favorite.id !== character.id
                                        )
                                    );
                                }}
                            >
                                Remove Favorite
                            </Button>
                        </Card.Body>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default FavoriteCharactersPage;
