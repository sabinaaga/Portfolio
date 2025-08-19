
import React from "react";
import { projects } from "./data/projects";
import ProjectCard from "./components/ProjectCard";

function App() {
  return (
    <div className="App" style={{fontFamily:"Arial, sans-serif", maxWidth:"900px", margin:"auto"}}>
      <header style={{textAlign:"center", padding:"20px"}}>
        <h1>Sabina Agayeva</h1>
        <p>Full-Stack Developer (C#, React, SQL)</p>
      </header>

      <section id="projects">
        <h2>Projects</h2>
        <div className="projects-grid" style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px"}}>
          {projects.map((proj, idx) => (
            <ProjectCard key={idx} project={proj} />
          ))}
        </div>
      </section>
      
      <section id="skills">
        <h2>Skills</h2>
        <p>Backend: C#, .NET, MS SQL, REST API</p>
        <p>Frontend: React, JavaScript, HTML, CSS, SCSS</p>
        <p>Architecture & Principles: MVC, Onion Architecture, OOP, SOLID</p>
        <p>Tools: Git, GitBash, Postman</p>
        <p>Languages: Russian, Azerbaijani, English (Intermediate)</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Email: sabinaba@code.edu.az</p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/sabina-agayeva-8b9bba346">LinkedIn Profile</a></p>
        <p>GitHub: <a href="https://github.com/sabinaaga">GitHub Profile</a></p>
      </section>
    </div>
  );
}

export default App;
