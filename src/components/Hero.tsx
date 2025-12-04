import { ArrowDown, Sparkles } from "lucide-react";
import profilePhoto from "../assets/profile.jpg";


const Hero = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-lavender/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-coral/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-mint/10 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10 pt-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* ✅ REAL Profile Image */}
          <div className="relative animate-fade-up">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden glass-card p-2 shadow-xl">
              <img
                src={profilePhoto}
                alt="Profile"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/20 rounded-2xl blur-xl" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-coral/30 rounded-full blur-xl" />
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lavender-light border border-primary/20 mb-6 animate-fade-up">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Available for opportunities
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-up stagger-1">
              Hi, I'm <span className="gradient-text">BARNIKA L T</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-6 animate-fade-up stagger-2">
              Full-Stack Developer
            </p>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-up stagger-3">
              I'm a passionate developer who loves building beautiful, user-friendly
              applications. With a keen eye for design and a heart for clean code, I
              transform ideas into digital experiences that people love to use.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start animate-fade-up stagger-4">
              <a
                href="#projects"
                className="px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-semibold shadow-soft hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-4 rounded-2xl bg-card border border-border text-foreground font-semibold shadow-soft hover:shadow-card hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a
            href="#education"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-sm">Scroll down</span>
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
