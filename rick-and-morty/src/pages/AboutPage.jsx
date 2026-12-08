import Card from 'react-bootstrap/Card';

function AboutPage() {
    return (
        <div className="container mt-4">
            <h1>About Rick and Morty</h1>

            <Card border="success">
                <Card.Body>
                    <Card.Title>About the Show</Card.Title>

                    <Card.Text>
                        Rick and Morty is an animated science fiction
                        comedy series that follows the adventures of
                        Rick Sanchez, a brilliant but reckless scientist,
                        and his grandson, Morty Smith.
                    </Card.Text>

                    <Card.Text>
                        Together, they travel across different dimensions,
                        explore alien worlds, and encounter unusual
                        creatures while dealing with family life.
                    </Card.Text>

                    <Card.Title>Show Information</Card.Title>

                    <Card.Text>
                        Creators: Justin Roiland and Dan Harmon
                        <br />
                        First aired: December 2, 2013
                        <br />
                        Genre: Science Fiction, Animation, Comedy
                        <br />
                        Network: Adult Swim
                    </Card.Text>
                </Card.Body>
            </Card>
        </div>
    );
}

export default AboutPage;