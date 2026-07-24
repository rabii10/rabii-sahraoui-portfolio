import "./Experience.css";
import { experiences } from "../../data/experience";

import {
  FaBriefcase,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container">

        {/* Section Header */}

        <div className="section-header">

          <h2 className="section-title">
            Experience
          </h2>

          <p className="section-subtitle">
            Rabii Sahraoui has extensive professional experience in cybersecurity,
            software development and OT/ICS security through internships and
            hands-on projects.
          </p>

        </div>

        {/* Timeline */}

        <div className="timeline">

          {experiences.map((experience) => (

            <div
              className="timeline-item"
              key={experience.id}
            >

              <div className="timeline-dot"></div>

              <div className="timeline-card">

                <h3>{experience.title}</h3>

                <div className="company">

                  <FaBriefcase />

                  <span>{experience.company}</span>

                </div>

                <div className="experience-info">

                  <div>

                    <FaCalendarAlt />

                    <span>{experience.period}</span>

                  </div>

                  <div>

                    <FaMapMarkerAlt />

                    <span>{experience.location}</span>

                  </div>

                </div>

                <ul>

                  {experience.description.map((item, index) => (

                    <li key={index}>
                      {item}
                    </li>

                  ))}

                </ul>

                <div className="experience-technologies">

                  {experience.technologies.map((tech) => (

                    <span
                      className="tech-badge"
                      key={tech}
                    >
                      {tech}
                    </span>

                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;