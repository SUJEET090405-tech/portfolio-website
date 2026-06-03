import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";
import { TypeAnimation }
from "react-type-animation";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <h3>Hello, I'm</h3>

        <h1>
          <span>SUJEET </span>
        </h1>

        <h2>

<TypeAnimation
sequence={[
"Full Stack Developer",
2000,
"React Developer",
2000,
"Java Developer",
2000,
"Cloud Enthusiast",
2000
]}
wrapper="span"
speed={50}
repeat={Infinity}
/>
        </h2>

        <p>
          Passionate about building modern,
          scalable web applications using
          React, Node.js and cloud technologies.
        </p>

        <div className="hero-buttons">
          <button>View Projects</button>

          <a
            href="/resume.pdf.pdf"
            download
          >
            Resume
          </a>
        </div>

        <div className="social-icons">
          <FaGithub />
          <FaLinkedin />
          <FaEnvelope />
        </div>

      </div>

      <div className="hero-right">
        <img
          src="/profile.jpg.jpeg"
          alt="profile"
        />
      </div>

    </section>
  );
}

export default Hero;