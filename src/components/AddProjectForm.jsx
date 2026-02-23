import React, { useState } from "react";

function AddProjectForm({ projects, setProjects }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [githubUrl, setGithubUrl] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !description.trim()) return;

    const newProject = {
      id: crypto.randomUUID(),
      title,
      description,
      githubUrl,
    };

    setProjects([...projects, newProject]);

    // Reset form
    setTitle("");
    setDescription("");
    setGithubUrl("");
  }

  return (
  <div className="card">
      <h2>Add A New Project</h2>

    <form onSubmit={handleSubmit}>

     <label htmlFor="title">Title:</label>
     <input
      id="title"
      type="text"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

     <label htmlFor="description">Description:</label>
     <textarea
      id="description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
    />
      <label htmlFor="githubUrl">GitHub URL:</label>

     <input
      id="githubUrl"
      type="url"
      value={githubUrl}
      onChange={(e) => setGithubUrl(e.target.value)}
    />

     <button type="submit">
      Add
     </button>

    </form>
  </div>
 );
}

export default AddProjectForm;