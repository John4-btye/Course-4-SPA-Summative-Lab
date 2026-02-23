import React from "react";

function ProjectCard({ project, onDelete }) {
  return (
    <div className="card project-card">
      <button 
        className="delete-button"
        onClick={() => onDelete(project.id)}
        aria-label={`Delete ${project.title}`}
      >
        x
      </button>

      <div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        {project.githubUrl && (
          <a 
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="github-link"
          >
            View on Github 
          </a>
        )}
      </div>

    </div>
  );
}

export default ProjectCard;