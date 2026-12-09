import userData from "@/constants/data";

const Research = () => {
  return (
    <div className="research-container">
      <h2>Research</h2>

      <h3 className="research-subheading">Research Interests</h3>
      <div className="interest-tags">
        {userData.researchInterests.map((interest, idx) => (
          <span key={idx} className="interest-tag">{interest}</span>
        ))}
      </div>

      <h3 className="research-subheading">Current Research Projects</h3>
      <div className="research-grid">
        {userData.researchProjects.map((project, idx) => (
          <div key={idx} className="research-card">
            <h4>{project.title}</h4>
            <a href={project.labLink} target="_blank" rel="noopener noreferrer">
              {project.lab}
            </a>
            <div className="year">{project.year}</div>
            <p>{project.desc}</p>
          </div>
        ))}
      </div>

      <h3 className="research-subheading">Publications</h3>
      <ul className="publication-list">
        {userData.publications.map((pub, idx) => (
          <li key={idx} className="publication-item">
            <a href={pub.link} target="_blank" rel="noopener noreferrer" className="publication-title">
              {pub.title} <i className="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
            <p className="publication-authors">{pub.authors}</p>
            <p className="publication-venue">{pub.venue}, {pub.year}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Research;
