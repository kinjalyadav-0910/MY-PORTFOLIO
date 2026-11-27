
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

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <small>{project.tech}</small>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;
