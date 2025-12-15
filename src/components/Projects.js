import "./Projects.css";

function Projects() {
  const projectList = [
    {
      title: "Developed Multiple Mobile and Web Applications",
      description: "Successfully built and deployed mobile apps and responsive web projects as part of academic work and personal passion projects, demonstrating adaptability in both front-end and back-end development.",
    },
    {
      title: "Consistent Academic Excellence",
      description: "Maintained strong academic performance in core Computer Science subjects, including programming, data structures, algorithms, and software engineering.",
    },
    {
      title: "Completed Specialized Training & Certifications",
      description: "Participated in skill-building workshops and online courses to broaden expertise in web development, mobile development, and modern frameworks.",
    },
        {
      title: "Active Contributor in Group Projects",
      description: "Android Studio Collaborated effectively in team-based software development tasks, taking ownership of key features and ensuring smooth integration within the final product. with real-time detection to Fish.",
    },
    {
      title: "Student Leader",
      description: "Led student initiatives, coordinated events, and supervised committees to ensure successful execution of school programs. Demonstrated strong leadership, decision-making, and organizational skills while representing the student body.",
    },
    {
      title: "Mentored and Supported Fellow Students",
      description: "Provided guidance to peers in both academic and non-academic matters, showcasing empathy, initiative, and a commitment to uplifting others.",
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Achievements</h2>

      <div className="project-grid">
        {projectList.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
