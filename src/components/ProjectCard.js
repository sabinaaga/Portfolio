
import React from "react";

export default function ProjectCard({ project }) {
  return (
    <div className="project-card" style={{border:"1px solid #ccc", padding:"10px", margin:"10px"}}>
      <img src={project.screenshot} alt={project.title} style={{width:"100%"}} />
      <h3>{project.title}</h3>
      <p><strong>{project.type}</strong></p>
      <p>{project.description}</p>
      <p><strong>Technologies:</strong> {project.technologies.join(", ")}</p>
      <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>
    </div>
  );
}
