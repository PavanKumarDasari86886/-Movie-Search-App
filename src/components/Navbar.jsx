import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h1>NETFLIX MOVIES</h1>

            <div>
                <Link to="/">Home</Link>
                <Link to="/favorites">My List</Link>
            </div>
        </nav>
    );
}

export default Navbar;