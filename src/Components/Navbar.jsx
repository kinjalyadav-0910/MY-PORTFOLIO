<<<<<<< HEAD
import { NavLink } from "react-router-dom";
=======

import { Link } from "react-router-dom";
>>>>>>> origin/main

function Navbar() {
  return (
    <nav className="navbar">
<<<<<<< HEAD

      <h2 className="logo">
        Kinjal<span>.</span>
      </h2>

      <div className="nav-links">

        <NavLink to="/">Home</NavLink>

        <NavLink to="/about">About</NavLink>

        <NavLink to="/projects">Projects</NavLink>

        <NavLink to="/contact">Contact</NavLink>

      </div>

=======
      <h2 className="logo">MyPortfolio.</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </div>
>>>>>>> origin/main
    </nav>
  );
}

<<<<<<< HEAD
export default Navbar;
=======
export default Navbar;
>>>>>>> origin/main
