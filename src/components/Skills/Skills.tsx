import "./Skills.css";
import { skills } from "../../data/skills";
import { FaCode } from "react-icons/fa";

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-title">
          <h2>Skills</h2>
        </div>

        <div className="skills-grid">
          {skills.map((category) => (
            <div className="skills-card" key={category.category}>
              <div className="card-header">
                <FaCode className="card-icon" />
                <h3>{category.category}</h3>
              </div>

              <div className="items-grid">
                {category.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div className="skill-box" key={item.name}>
                      <Icon className="skill-icon" />
                      <span>{item.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;