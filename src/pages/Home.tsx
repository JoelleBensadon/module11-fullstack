import { Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <h1>Welcome to the User Portal</h1>
            <p>Please log in to access your dashboard.</p>

            <Link to="/login">Login</Link>
        </div>
    );
}

export default Home;