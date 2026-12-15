const skillGroups = [
  {
    title: "Frontend",
    description: "Building responsive and interactive user interfaces.",
    skills: [
      { name: "HTML5", level: "Markup", icon: "html5", color: "E34F26" },
      { name: "CSS3", level: "Styling", icon: "css3", color: "1572B6" },
      { name: "JavaScript", level: "Programming", icon: "javascript", color: "F7DF1E" },
      { name: "TypeScript", level: "Typed JavaScript", icon: "typescript", color: "3178C6" },
      { name: "React.js", level: "UI library", icon: "react", color: "61DAFB" },
      { name: "Next.js", level: "React framework", icon: "nextdotjs", color: "FFFFFF" },
      { name: "Tailwind CSS", level: "CSS framework", icon: "tailwindcss", color: "06B6D4" },
      { name: "DaisyUI", level: "UI components", icon: "daisyui", color: "5A0EF8" },
      { name: "HeroUI", level: "React components", icon: "heroui", color: "FFFFFF" },
      { name: "Shadcn UI", level: "Reusable components", icon: "shadcnui", color: "FFFFFF" },
      { name: "Framer Motion", level: "Motion & animation", icon: "framer", color: "0055FF" },
    ],
  },
  {
    title: "Backend",
    description: "Creating server-side logic, APIs, authentication, and payments.",
    skills: [
      { name: "Node.js", level: "JavaScript runtime", icon: "nodedotjs", color: "5FA04E" },
      { name: "Express.js", level: "Backend framework", icon: "express", color: "FFFFFF" },
      { name: "REST APIs", level: "API development", icon: "postman", color: "FF6C37" },
      { name: "Better Auth", level: "Authentication", icon: "betterauth", color: "FFFFFF" },
      { name: "Stripe", level: "Payment integration", icon: "stripe", color: "635BFF" },
    ],
  },
  {
    title: "Database",
    description: "Working with data storage and database-driven applications.",
    skills: [
      { name: "MongoDB", level: "NoSQL database", icon: "mongodb", color: "47A248" },
    ],
  },
  {
    title: "Tools & Platforms",
    description: "Version control, API testing, and deployment tools.",
    skills: [
      { name: "Git", level: "Version control", icon: "git", color: "F05032" },
      { name: "GitHub", level: "Code hosting", icon: "github", color: "FFFFFF" },
      { name: "Postman", level: "API testing", icon: "postman", color: "FF6C37" },
      { name: "Vercel", level: "Deployment", icon: "vercel", color: "FFFFFF" },
    ],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / TOOLKIT</p>
            <h2 className="section-title">
              Skills & technologies<span className="gradient-text">.</span>
            </h2>
          </div>
          <p className="section-intro">
            My development toolkit, organized by the role each technology plays in building full-stack applications.
          </p>
        </div>

        <div className="skill-groups">
          {skillGroups.map((group, groupIndex) => (
            <div className="skill-group" key={group.title}>
              <div className="skill-group-heading">
                <div>
                  <p className="eyebrow">0{groupIndex + 1} / SKILL CATEGORY</p>
                  <h3>{group.title}</h3>
                </div>
                <p>{group.description}</p>
              </div>
              <div className="skills-grid">
                {group.skills.map((skill, index) => (
                  <article className="skill-card" key={skill.name}>
                    <span className="skill-number">{String(index + 1).padStart(2, "0")}</span>
                    <div className="skill-logo-wrap">
                      <img
                        className="skill-logo"
                        src={`https://cdn.simpleicons.org/${skill.icon}/${skill.color}`}
                        alt={`${skill.name} logo`}
                        width="32"
                        height="32"
                        loading="lazy"
                      />
                    </div>
                    <h4>{skill.name}</h4>
                    <p>{skill.level}</p>
                    <span className="skill-arrow" aria-hidden="true">↗</span>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="learning-strip">
          <span className="learning-strip-icon" aria-hidden="true">✦</span>
          <div>
            <strong>Always learning, always building</strong>
            <p>Practicing through real projects in the Programming Hero Batch 14 community.</p>
          </div>
          <a href="#projects">See my work <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
