import { Briefcase, Calendar, Building } from "lucide-react";

const experienceData = [
  {
    role: "Full Stack Developer",
    company: "Syncner",
    period: "July 2025-November 2025",
    location: "Remote,Online",
    responsibilities: [
  `Worked as a Full-Stack Developer Intern responsible for developing scalable front-end components, 
  building backend APIs using Node.js and managing MongoDB databases. Actively collaborated with teams 
  using Git, fixed bugs, integrated APIs, and participated in agile development practices while 
  contributing to real-world projects at Syncner.`,
],

  },
  {
    role: "Full Stack Developer",
    company: "WebGen Technology",
    period: "July 2024 - 2022",
    location: "Remote",
    responsibilities: [
      `Worked as a Full-Stack Developer Intern at WebGen Technology, where I developed scalable and responsive front-end components, built secure backend APIs using Node.js/Express, and managed MongoDB databases. I collaborated with cross-functional teams using Git, resolved bugs, integrated third-party APIs, and actively contributed to agile development processes while delivering real-world, production-ready features`
    ],
  },
 
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-card">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title animate-fade-up">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle mx-auto animate-fade-up stagger-1">
            My professional journey and the companies I've had the pleasure to work with
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-coral to-mint" />

          <div className="space-y-12">
            {experienceData.map((exp, index) => (
              <div
                key={index}
                className="relative pl-8 md:pl-20 animate-fade-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-8 w-4 h-4 -translate-x-1/2 rounded-full bg-primary shadow-glow z-10" />

                {/* Content Card */}
                <div className="glass-card-hover p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-primary font-medium">
                        <Building className="w-4 h-4" />
                        <span>{exp.company}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-lavender-light text-sm font-medium text-primary">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4">{exp.location}</p>

                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
