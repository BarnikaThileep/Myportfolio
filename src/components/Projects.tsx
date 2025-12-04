import { ExternalLink, Github, Folder } from "lucide-react";

const projectsData = [
  {
    title: "Filter to Green",
    description: "A application that engages users to perform eco-friendly activities and earn rewards" ,
    tech: ["React", "Node.js", "MongoDB",],
    github: "https://github.com",
    demo: "https://demo.com",
    color: "lavender",
  },
  {
    title: "Ask",
    description: "It is an AI powered ChatBot that provide instance responses and engage in interactive conversations ",
    tech: ["TypeScript", "Gemini API",],
    github: "https://github.com",
    demo: "https://demo.com",
    color: "coral",
  },
  {
    title: "Book My Dining",
    description: "It offers seamless dining experience by allowing users to browse menusplace orders and bookn table in advance",
    tech: ["React", "Node.js", "Mongodb",],
    github: "https://github.com",
    demo: "https://demo.com",
    color: "mint",
  },
 
 
  
];

const colorVariants = {
  lavender: "from-lavender-light to-lavender/30",
  coral: "from-coral-light to-coral/30",
  mint: "from-mint-light to-mint/30",
  peach: "from-peach to-coral-light",
  "soft-pink": "from-soft-pink to-lavender-light",
  "soft-blue": "from-soft-blue to-mint-light",
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gradient-hero">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title animate-fade-up">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle mx-auto animate-fade-up stagger-1">
            A selection of my recent work showcasing my skills and creativity
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project, index) => (
            <div
              key={index}
              className="group glass-card-hover overflow-hidden animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Thumbnail */}
              <div className={`h-48 bg-gradient-to-br ${colorVariants[project.color as keyof typeof colorVariants]} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Folder className="w-16 h-16 text-foreground/20 group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
