import "./Projects.css";
import { projects } from "../../data/projects";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">

        <div className="section-title">
          <h2>Projects</h2>
        </div>

        <div className="projects-description">
          <p>
            Featured work and a selection of public projects from my GitHub
            profile{" "}
            <a
              href="https://github.com/rabii10"
              target="_blank"
              rel="noopener noreferrer"
              className="github-profile"
            >
              (@rabii10)
            </a>
            , showcasing my cybersecurity, OT/ICS, web and mobile development
            expertise.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span className="tech-badge" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub />
                    View on GitHub
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  )}

                </div>

              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;