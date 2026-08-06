import "./Hero.css";
import { HiArrowDown } from "react-icons/hi";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <h1>Rabii Sahraoui</h1>

        <h2>
          Cybersecurity Engineer
          <span>|</span>
          Full Stack Developer
        </h2>

        <p>
          Welcome to Rabii Sahraoui's portfolio. Cybersecurity Engineer and Full
          Stack Developer specializing in Network Security, OT/ICS Security and
          Secure Software Development. Experienced in designing intelligent
          security systems, building scalable applications and integrating
          Generative AI into modern cybersecurity workflows.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>

          <a href="#contact" className="btn btn-outline">
            Get In Touch
          </a>
        </div>

        <div className="hero-arrow">
          <a href="#about" aria-label="Scroll to About section">
            <HiArrowDown />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;