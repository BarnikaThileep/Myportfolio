import { GraduationCap, Calendar, MapPin } from "lucide-react";

const educationData = [
  {
    degree: "Bachelor of Technology in Information Technology",
    institution: "SNS College of Engineering",
    location: "Coimbatore,India",
    period: "2022 - 2026",
    
    highlights: ["GPA: 9.22/10",],
  },
  {
    degree: "HSC",
    institution: "Amala Matric Higher Secondary School",
    location: "Erode,India",
    period: "2021 - 2022",
    
    highlights: ["Computer Stream", "90%",],
  },
  {
    degree: "SSLC",
    institution: "Amala Matric Higher Secondary School",
    location: "Erode,India",
    period: "2019 - 2020",
    
    highlights: [ "90%",],
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-card">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title animate-fade-up">
            <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subtitle mx-auto animate-fade-up stagger-1">
            My academic journey 
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-coral to-mint hidden md:block" />

          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } animate-fade-up`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-primary shadow-glow z-10 hidden md:block" />

                {/* Content Card */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                  <div className="glass-card-hover p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 rounded-xl bg-lavender-light">
                        <GraduationCap className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-foreground mb-1">{edu.degree}</h3>
                        <p className="text-primary font-medium">{edu.institution}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">{edu.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {edu.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-mint-light text-accent-foreground"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
