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

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <h4>Technologies Used:</h4>

            <span>{project.technology}</span>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;