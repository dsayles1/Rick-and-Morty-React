import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import axios from 'axios';
import Card from 'react-bootstrap/Card';



function CharacterDetailsPage() {
    const { id } = useParams();
    const [character, setCharacter] = useState(null);
   

    useEffect(() => {
        async function fetchCharacter() {
            try {
                const response = await axios.get(
                    `https://rickandmortyapi.com/api/character/${id}`
                );

                setCharacter(response.data);
                console.log(response.data);

            } catch (error) {
                console.error('Error fetching character:', error);
            }
        }

        fetchCharacter();
    }, [id]);
    
    if (!character) {
        return <p>Loading character...</p>;
}

    return (
    <div className="container mt-4">
        <h1>Character Details</h1>

        <Card
            border={
                character.status === 'Alive'
                    ? 'success'
                    : character.status === 'Dead'
                    ? 'danger'
                    : 'secondary'
            }
            style={{ width: '25rem' }}
        >
            <Card.Img
                variant="top"
                src={character.image}
                alt={character.name}
            />

            <Card.Body>
                <Card.Title>{character.name}</Card.Title>

                <Card.Text>
                    ID: {character.id}
                    <br />
                    Status: {character.status}
                    <br />
                    Species: {character.species}
                    <br />
                    Type: {character.type || 'None'}
                    <br />
                    Gender: {character.gender}
                    <br />
                    Origin: {character.origin.name}
                    <br />
                    Location: {character.location.name}
                    <br />
                    Episodes: {character.episode.length}
                    <br />
                    Created: {character.created}
                    <br />
                    API URL: <a href={character.url} target="_blank" rel="noopener noreferrer">
                        View Character API
                    </a>
                </Card.Text>
                <Card.Title>Episode Appearances</Card.Title>

                <ul>
                    {character.episode.map((episode) => (
                        <li key={episode}>
                            <a href={episode} target="_blank" rel="noopener noreferrer">
                                Episode {episode.split('/').pop()}
                            </a>
                        </li>
                    ))}
                </ul>
            </Card.Body>
        </Card>
    </div>
);
}

export default CharacterDetailsPage;