import "./Footer.css";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaGlobe,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-grid">

          {/* Contact */}

          <div className="footer-column">

            <h3>Contact</h3>

            <div className="footer-contact">

              <p>

                <FaEnvelope className="footer-icon" />

                <span>
                  rabiisahraoui77@gmail.com
                </span>

              </p>

              <p>

                <FaPhoneAlt className="footer-icon" />

                <span>
                  +216 23 944 582
                </span>

              </p>

              <p>

                <FaMapMarkerAlt className="footer-icon" />

                <span>
                  Kasserine, Tunisia
                </span>

              </p>

            </div>

          </div>

          {/* Quick Links */}

          <div className="footer-column">

            <h3>Quick Links</h3>

            <nav className="footer-links">

              <a href="#about">About</a>

              <a href="#skills">Skills</a>

              <a href="#projects">Projects</a>

              <a href="#experience">Experience</a>

              <a href="#education">Education</a>

              <a href="#contact">Contact</a>

            </nav>

          </div>

          {/* Social */}

          <div className="footer-column">

            <h3>Connect</h3>

            <div className="footer-social">

              <a
                href="https://www.linkedin.com/in/rabii-sahrawi-b00174315/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://github.com/rabii10"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
  href="https://vercel.com/rabiisahraoui/rabii-sahraoui-portfolio"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Portfolio"
>
  <FaGlobe />
</a>

            </div>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © 2026 Rabii Sahraoui. All rights reserved.
          </p>

          <span>
            Cybersecurity Expert | Full Stack Developer | Tunisia
          </span>

        </div>

      </div>

    </footer>
  );
}

export default Footer;