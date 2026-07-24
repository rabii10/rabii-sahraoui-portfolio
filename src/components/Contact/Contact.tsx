import "./Contact.css";

import { contact } from "../../data/contact";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">

        {/* Section Header */}

        <div className="section-header">

          <h2 className="section-title">
            Contact Rabii Sahraoui
          </h2>

          <p className="section-subtitle">
            Get in touch with Rabii Sahraoui. Rabii is always open to discussing
            new opportunities, exciting projects, or simply having a conversation
            about cybersecurity, software development, and emerging technologies.
          </p>

        </div>

        {/* Contact Cards */}

        <div className="contact-grid">

          <article className="contact-card">

            <FaEnvelope className="contact-icon" />

            <h3>Email</h3>

            <p>{contact.email}</p>

          </article>

          <article className="contact-card">

            <FaPhoneAlt className="contact-icon" />

            <h3>Phone</h3>

            <p>{contact.phone}</p>

          </article>

          <article className="contact-card">

            <FaMapMarkerAlt className="contact-icon" />

            <h3>Location</h3>

            <p>{contact.location}</p>

          </article>

        </div>

        {/* Social */}

        <div className="social-card">

          <h3>Connect With Me</h3>

          <div className="social-icons">

            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;