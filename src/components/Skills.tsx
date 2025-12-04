import { Code, Database, Palette, Cloud, Terminal, Smartphone } from "lucide-react";

const skillCategories = [
  {
    name: "Frontend",
    icon: Code,
    color: "lavender",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Tailwind CSS"],
  },
  {
    name: "Backend",
    icon: Terminal,
    color: "coral",
    skills: ["Node.js", "Express",],
  },
  {
    name: "Database",
    icon: Database,
    color: "mint",
    skills: ["MongoDB", "MySQL", ],
  },
  
  
  
];

const colorVariants = {
  lavender: { bg: "bg-lavender-light", text: "text-primary", border: "border-primary/20" },
  coral: { bg: "bg-coral-light", text: "text-secondary-foreground", border: "border-coral/20" },
  mint: { bg: "bg-mint-light", text: "text-accent-foreground", border: "border-mint/20" },
  "soft-blue": { bg: "bg-soft-blue", text: "text-foreground", border: "border-soft-blue/50" },
  "soft-pink": { bg: "bg-soft-pink", text: "text-foreground", border: "border-soft-pink/50" },
  peach: { bg: "bg-peach", text: "text-foreground", border: "border-coral/20" },
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gradient-hero">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title animate-fade-up">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle mx-auto animate-fade-up stagger-1">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const colors = colorVariants[category.color as keyof typeof colorVariants];

            return (
              <div
                key={index}
                className="glass-card-hover p-6 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl ${colors.bg} ${colors.border} border`}>
                    <Icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{category.name}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className={`skill-badge ${colors.bg} ${colors.text} border ${colors.border}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Skill Progress Section */}
        <div className="mt-16 glass-card p-8 animate-fade-up">
          <h3 className="text-xl font-bold text-foreground mb-8 text-center">Core Proficiencies</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: "React & Frontend", level: 95, color: "bg-primary" },
              { name: "Node.js & Backend", level: 88, color: "bg-coral" },
              { name: "Database Design", level: 82, color: "bg-mint" },
              
            ].map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-foreground">{skill.name}</span>
                  <span className="text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                    style={{ 
                      width: `${skill.level}%`,
                      animation: `slideRight 1.5s ease-out ${index * 0.2}s forwards`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
