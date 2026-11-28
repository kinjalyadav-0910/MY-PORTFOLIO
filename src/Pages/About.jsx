import SectionHeading from "../components/SectionHeading";

function About() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "ReactJS",
    "Python",
    "C++",
    "Java",
    "MySQL",
    "Django",
    "Git & GitHub",
    "Photoshop",
    "CorelDRAW"
  ];

  return (
    <section className="page">

      <SectionHeading
        title="About Me"
        subtitle="Get to know more about me and my skills."
      />

      <div className="about-content">

        <h2>Who Am I?</h2>

        <p>
          My name is Kinjal Yadav.
          I am a BCA graduate from
          Tilak Maharashtra Vidyapeeth.

          I am interested in web development
          and programming. I enjoy learning
          new technologies and creating
          useful projects.

          I am a quick learner and problem
          solver who enjoys working in a team.
        </p>

        <h2>Education</h2>

        <div className="education-card">

          <h3>Bachelor of Computer Applications</h3>

          <p>Tilak Maharashtra Vidyapeeth</p>

          <p>Graduation: 2025</p>

        </div>

        <h2>My Skills</h2>

        <div className="skills">

          {skills.map((skill, index) => (
            <span key={index}>
              {skill}
            </span>
          ))}

        </div>

      </div>

    </section>
  );
}

export default About;
