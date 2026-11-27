
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">

        <p className="welcome">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Your Name</span>
        </h1>

        <h2>I'm a Web Developer</h2>

        <p>
          I am a passionate student interested in
          web development and modern technology.
          I enjoy creating beautiful and responsive
          websites.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="btn">
            View My Work
          </Link>

          <Link to="/contact" className="btn outline">
            Contact Me
          </Link>
        </div>

      </div>

      <div className="profile">
        <img src="/profile.jpg" alt="My Profile" />
      </div>
    </section>
  );
}

export default Home;
