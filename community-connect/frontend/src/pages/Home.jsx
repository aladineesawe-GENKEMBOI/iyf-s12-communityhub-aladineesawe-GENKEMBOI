import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <nav className="navbar">
        <h2>Community Connect</h2>

        <div>
          <Link to="/login">Login</Link>
          <Link to="/register" className="nav-button">
            Join Community
          </Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Connect. Share. Grow Together.</h1>

        <p>
          Welcome to Community Connect, a platform where people
          connect, share ideas, and build stronger communities.
        </p>

        <Link to="/register" className="primary-button">
          Get Started
        </Link>
      </section>
    </div>
  );
}

export default Home;