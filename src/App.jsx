<<<<<<< HEAD
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
=======

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
>>>>>>> origin/main

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App() {
  return (
<<<<<<< HEAD
    <>
=======
    <BrowserRouter>

>>>>>>> origin/main
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

<<<<<<< HEAD
      <Footer />
    </>
  );
}

export default App;
=======
      <footer>
        <p>
          © 2026 Your Name | Personal Portfolio
        </p>
      </footer>

    </BrowserRouter>
  );
}

export default App;
>>>>>>> origin/main
