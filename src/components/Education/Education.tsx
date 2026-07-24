import "./Education.css";
import { education } from "../../data/education";

import {
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Education() {
  return (
    <section className="education" id="education">
      <div className="container">

        {/* Section Header */}

        <div className="section-header">


          <h2 className="section-title">
            Education
          </h2>


        </div>

        {/* Education Cards */}

        <div className="education-grid">

          {education.map((item) => (

            <article
              className="education-card"
              key={item.id}
            >

              <div className="education-icon">

                <FaGraduationCap />

              </div>

              <h3>{item.degree}</h3>

              <h4>{item.institution}</h4>

              <div className="education-info">

                <div>

                  <FaCalendarAlt />

                  <span>{item.period}</span>

                </div>

                <div>

                  <FaMapMarkerAlt />

                  <span>{item.location}</span>

                </div>

              </div>

            </article>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Education;