<<<<<<< HEAD
import SectionHeading from "../components/SectionHeading";

function Projects() {

  const projects = [
    {
      title: "Smart Irrigation System",
      description:
        "An IoT-based project that monitors soil moisture and supports automatic irrigation.",
      technology: "ESP32, Blynk, IoT"
    },

    {
      title: "Airline Reservation System",
      description:
        "A web application concept for managing airline reservation information.",
      technology: "Python, Django"
    },

    {
      title: "Calculator",
      description:
        "A simple calculator application that performs basic mathematical operations.",
      technology: "HTML, CSS, JavaScript"
    }
  ];

  return (
    <section className="page">

      <SectionHeading
        title="My Projects"
        subtitle="Some of my academic and practice projects."
      />

      <div className="project-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>
=======

const projects = [
  {
    title: "Personal Portfolio",
    description: "A responsive portfolio website.",
    tech: "ReactJS, CSS"
  },
  {
    title: "Restaurant Website",
    description: "A modern restaurant website.",
    tech: "HTML, CSS, JavaScript"
  },
  {
    title: "Student Management",
    description: "A student information interface.",
    tech: "ReactJS, CSS"
  }
];

function Projects() {
  return (
    <section className="section">
      <p className="welcome">MY RECENT WORK</p>

      <h1>My <span>Projects</span></h1>

      <div className="project-grid">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-icon">💻</div>
>>>>>>> origin/main

            <h2>{project.title}</h2>

            <p>{project.description}</p>

<<<<<<< HEAD
            <h4>Technologies Used:</h4>

            <span>{project.technology}</span>

          </div>

        ))}

      </div>

=======
            <small>{project.tech}</small>
          </div>
        ))}

      </div>
>>>>>>> origin/main
    </section>
  );
}

<<<<<<< HEAD
export default Projects;
=======
export default Projects;
>>>>>>> origin/main
