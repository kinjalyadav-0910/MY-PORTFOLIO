<<<<<<< HEAD
import SectionHeading from "../components/SectionHeading";

function Contact() {
  return (
    <section className="page">

      <SectionHeading
        title="Contact Me"
        subtitle="Feel free to connect with me."
      />

      <div className="contact-box">

        <h2>Let's Connect!</h2>

        <p>
          I am open to learning opportunities
          and professional connections.
        </p>

        <p>
          <strong>Email:</strong>
          {" "}
          <a href="mailto:your-email@example.com">
            your-email@example.com
          </a>
        </p>

        <p>
          <strong>Location:</strong> Mumbai, India
        </p>

        <p>
          <strong>GitHub:</strong>
          {" "}
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            Visit GitHub
          </a>
        </p>

        <p>
          <strong>LinkedIn:</strong>
          {" "}
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            Visit LinkedIn
          </a>
        </p>

      </div>

=======

function Contact() {
  return (
    <section className="section">
      <p className="welcome">LET'S CONNECT</p>

      <h1>Contact <span>Me</span></h1>

      <div className="contact-card">
        <h2>Have a project in mind?</h2>

        <p>Feel free to contact me!</p>

        <p>Email: yourname@gmail.com</p>

        <p>Phone: +91 XXXXXXXXXX</p>

        <p>Location: Your City, India</p>

        <a
          href="mailto:yourname@gmail.com"
          className="btn"
        >
          Send Me an Email
        </a>
      </div>
>>>>>>> origin/main
    </section>
  );
}

<<<<<<< HEAD
export default Contact;
=======
export default Contact;
>>>>>>> origin/main
