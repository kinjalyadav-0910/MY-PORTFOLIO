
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

        <h2>My Skills</h2>

        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>ReactJS</span>
          <span>Bootstrap</span>
          <span>Python</span>
        </div>
      </div>
    </section>
  );
}

export default About;
