
import "./Certifications.css";
import { FiShield, FiExternalLink } from "react-icons/fi";

function Certifications() {
  const certifications = [
    {
      name: "Fortinet NSE 1 – Cybersecurity",
      description: "Cybersecurity and Cloud Fundamentals 1.0",
      date: "October 17, 2026",
      file: "/certificates/fortinet-nse1.pdf",
    },
    {
      name: "Fortinet NSE 2 – Cybersecurity",
      description: "Introduction to the Next Generation Firewall 1.0",
      date: "October 17, 2026",
      file: "/certificates/fortinet-nse2.pdf",
    },
    {
      name: "Fortinet NSE 3 – Cybersecurity",
      description: "FortiGate 7.6 Operator",
      date: "November 9, 2026",
      file: "/certificates/fortinet-nse3.pdf",
    },
  ];

  return (
    <section
      className="certifications section"
      id="certifications"
    >
      <div className="container">

        {/* Section title */}
        <div className="section-title">
          <h2>Certifications</h2>
        </div>

        {/* Introduction */}
        <p className="certifications-intro">
          Rabii Sahraoui has earned professional certifications in
          cybersecurity from Fortinet, demonstrating his knowledge
          of cybersecurity fundamentals, next-generation firewalls
          and network security.
        </p>

        {/* Certifications list */}
        <div className="certifications-content">
          {certifications.map((cert) => (
            <div
              className="certification-item"
              key={cert.name}
            >
              <FiShield className="certification-shield" />

              <div className="certification-info">
                <h3>{cert.name}</h3>

                <p className="certification-description">
                  {cert.description}
                </p>

                <p className="certification-date">
                  Issued: {cert.date}
                </p>

                <span className="certification-status">
                  Completed
                </span>
              </div>

              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="certification-link"
                title="View Certificate"
                aria-label={`View ${cert.name} certificate`}
              >
                <FiExternalLink />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certifications;
