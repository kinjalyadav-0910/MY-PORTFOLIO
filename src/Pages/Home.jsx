import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">

      <div className="home-content">

        <h3>Hello, I'm</h3>

        <h1>Kinjal Yadav</h1>

        <h2>Web Development Enthusiast</h2>

        <p>
          A motivated and hardworking fresher
          with basic knowledge of programming
          and web development. Eager to learn
          new skills and grow in a professional
          environment.
        </p>

        <div className="home-buttons">

          <Link to="/projects" className="btn">
            View My Projects
          </Link>

          <Link to="/contact" className="btn btn-outline">
            Contact Me
          </Link>

        </div>

      </div>

      <div className="profile-circle">
        <div className="profile-letter">K</div>
      </div>

    </section>
  );
}

export default Home;