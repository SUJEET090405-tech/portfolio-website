function Skills() {

  const skills = [
    { name: "React", level: "50%" },
    { name: "Node.js", level: "45%" },
    { name: "Java", level: "58%" },
    { name: "MongoDB", level: "40%" },
    { name: "AWS", level: "85%" }
  ];

  return (
    <section id="skills">
      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <h3>{skill.name}</h3>

            <div className="bar">
              <div
                className="progress"
                style={{ width: skill.level }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;