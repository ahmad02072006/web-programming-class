const skillGroups = [
  {
    number: "01",
    glyph: "⌘",
    glyphClass: "glyph-blue",
    title: "Code & create",
    description:
      "Languages and tools for turning ideas into working projects.",
    skills: ["Python", "HTML"],
  },
  {
    number: "02",
    glyph: "∑",
    glyphClass: "glyph-violet",
    title: "Data & insight",
    description:
      "Exploring data analysis, useful patterns, and machine learning.",
    skills: ["NumPy", "Pandas", "Machine Learning"],
  },
  {
    number: "03",
    glyph: "◈",
    glyphClass: "glyph-cyan",
    title: "Data systems",
    description:
      "Learning how information is structured, stored, and queried.",
    skills: ["SQL", "NoSQL"],
  },
];

export default function Skills() {
  return (
    <section
      className="section skills-section"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="page-shell">
        <div className="section-heading section-heading-row" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true"></span> Tools
              in my toolkit
            </p>
            <h2 id="skills-title">
              Learning by
              <br />
              <span className="gradient-text">building.</span>
            </h2>
          </div>
          <p className="section-aside">
            A growing foundation across programming, data, and the systems that
            connect them.
          </p>
        </div>
        <div className="skill-groups">
          {skillGroups.map((group, index) => (
            <article
              className="skill-group"
              data-reveal
              data-reveal-delay={index === 1 ? "80" : index === 2 ? "160" : undefined}
              key={group.number}
            >
              <div className="skill-group-top">
                <span className="skill-number">{group.number}</span>
                <span
                  className={`skill-glyph ${group.glyphClass}`}
                  aria-hidden="true"
                >
                  {group.glyph}
                </span>
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul className="skill-tags">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
