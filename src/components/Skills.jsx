const skills = [
  { name: "JavaScript", level: "Programming language", icon: "javascript", color: "F7DF1E" },
  { name: "TypeScript", level: "Typed JavaScript", icon: "typescript", color: "3178C6" },
  { name: "HTML5", level: "Web structure", icon: "html5", color: "E34F26" },
  { name: "CSS3", level: "Responsive styling", icon: "css3", color: "1572B6" },
  { name: "React.js", level: "UI development", icon: "react", color: "61DAFB" },
  { name: "Next.js", level: "React framework", icon: "nextdotjs", color: "FFFFFF" },
  { name: "Tailwind CSS", level: "Utility-first CSS", icon: "tailwindcss", color: "06B6D4" },
  { name: "DaisyUI", level: "Tailwind component library", icon: "daisyui", color: "5A0EF8" },
  { name: "HeroUI", level: "React component library", icon: "heroui", color: "FFFFFF" },
  { name: "Shadcn UI", level: "Reusable UI components", icon: "shadcnui", color: "FFFFFF" },
  { name: "Framer Motion", level: "UI animation", icon: "framer", color: "0055FF" },
  { name: "Node.js", level: "JavaScript runtime", icon: "nodedotjs", color: "5FA04E" },
  { name: "Express.js", level: "Backend framework", icon: "express", color: "FFFFFF" },
  { name: "MongoDB", level: "NoSQL database", icon: "mongodb", color: "47A248" },
  { name: "Better Auth", level: "Authentication", icon: "betterauth", color: "FFFFFF" },
  { name: "Stripe", level: "Payment integration", icon: "stripe", color: "635BFF" },
  { name: "REST APIs", level: "API integration", icon: "postman", color: "FF6C37" },
  { name: "Git", level: "Version control", icon: "git", color: "F05032" },
  { name: "GitHub", level: "Code collaboration", icon: "github", color: "FFFFFF" },
  { name: "Vercel", level: "Deployment platform", icon: "vercel", color: "FFFFFF" },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / TOOLKIT</p>
            <h2 className="section-title">
              Technologies I work with<span className="gradient-text">.</span>
            </h2>
          </div>
          <p className="section-intro">
            The languages, frameworks, UI libraries, and tools I use to build modern web applications.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className="skill-card" key={skill.name}>
              <span className="skill-number">0{index + 1}</span>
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
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
              <span className="skill-arrow" aria-hidden="true">↗</span>
            </article>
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
