import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <span className="project-year">{project.year}</span>
      <h3>{project.title}</h3>
      <ul className="project-features">
        {project.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      <div className="project-tech">
        {project.tech.map((tech, index) => (
          <span key={index} className="tech-tag">{tech}</span>
        ))}
      </div>
      <div className="project-links">
        <a href={project.githubLink} className="project-link">Link</a>
      </div>
    </div>
  );
};

export default ProjectCard;