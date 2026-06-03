function Projects() {

  const projects = [
    {
      title: "Turf Booking Application",
      desc: "Sports turf booking platform"
    },

    {
      title: "Hand Gesture Recognition",
      desc: "SIFT based recognition system"
    },

    {
      title: "Tournament Manager",
      desc: "Badminton tournament system"
    },

    {
      title: "React Authentication",
      desc: "Protected routes and sessions"
    }
  ];

  return (
    <section id="projects">

      <h2>Projects</h2>

      <div className="projects-grid">

        {projects.map((project,index)=>(
          <div
            className="project-card"
            key={index}
          >
            <h3>{project.title}</h3>

            <p>{project.desc}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;