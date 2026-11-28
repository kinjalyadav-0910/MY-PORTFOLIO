<<<<<<< HEAD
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
=======

function About() {
  return (
    <section className="section">
      <p className="welcome">GET TO KNOW ME</p>

      <h1>About <span>Me</span></h1>

      <div className="about-card">
        <h2>Hello! I'm Your Name</h2>

        <p>
          I am a passionate student interested in
          programming, web development and technology.
          I enjoy learning new skills and creating
          creative websites.
        </p>

        <p><b>Education:</b> Your College Name</p>
        <p><b>Course:</b> Your Course</p>
        <p><b>Location:</b> Your City</p>
>>>>>>> origin/main

        <h2>My Skills</h2>

        <div className="skills">
<<<<<<< HEAD

          {skills.map((skill, index) => (
            <span key={index}>
              {skill}
            </span>
          ))}

        </div>

      </div>

=======
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>ReactJS</span>
          <span>Bootstrap</span>
          <span>Python</span>
        </div>
      </div>
>>>>>>> origin/main
    </section>
  );
}

export default About;
