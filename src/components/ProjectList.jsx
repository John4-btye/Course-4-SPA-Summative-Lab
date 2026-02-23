import React from "react";
import ProjectCard from "./ProjectCard";

function ProjectList({ projects, searchQuery, onDelete }) {

  const filteredProjects = projects.filter((project) =>
      project.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
  );

  return (
    <div className="project-list">
      {filteredProjects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onDelete={onDelete}  
          />
        ))
      )}
    </div>
  );
}

export default ProjectList;