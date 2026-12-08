import { Link } from 'react-router'

function NavBar() {
    return (
        <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/characters">Characters</Link>
            <Link to="/favorites">Favorites</Link>
        </nav>
    );
}

export default NavBar