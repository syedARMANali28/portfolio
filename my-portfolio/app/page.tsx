"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowDown, Mail, Linkedin, Github, ExternalLink, Sparkles, BookOpen, Award, Code, Briefcase, Users, Star, Palette, Monitor, Rocket, Smartphone } from 'lucide-react';

type Service = {
  title: string;
  description: string;
  icon: string;
};

type Project = {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  link?: string;
  image?: string;
};

type Education = {
  degree: string;
  institution: string;
  period: string;
  description: string;
};

type Skill = {
  category: string;
  items: string[];
};

type Testimonial = {
  name: string;
  role: string;
  content: string;
  rating: number;
};

export default function Portfolio(): React.ReactElement {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string): void => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const services: Service[] = [
    {
      title: "UI/UX Design",
      description: "User research, wireframes, high-fidelity UI design with focus on intuitive experiences",
      icon: "design"
    },
    {
      title: "Website Design & Development",
      description: "Modern, responsive websites built with cutting-edge technologies",
      icon: "code"
    },
    {
      title: "Web Applications",
      description: "Scalable web apps with seamless user experiences and robust functionality",
      icon: "rocket"
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile solutions for iOS and Android",
      icon: "mobile"
    }
  ];

  const projects: Project[] = [
    {
      title: "Shoe Ecom UIUX Design",
      description: "Complete UI/UX design for shoe e-commerce platform with responsive layouts for big and small screens",
      tags: ["UI/UX", "Figma", "Responsive"],
      gradient: "from-purple-500 to-pink-500",
      link: "https://www.figma.com/design/hgNccG29rZKIcCz0Jl64WM/ninos?node-id=0-1&t=L93k6AZnCtnU3fjz-1",
      image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=600&fit=crop&q=80"
    },
    {
      title: "Full Stack E-commerce Website",
      description: "Complete e-commerce solution with modern design, shopping cart, and seamless checkout experience",
      tags: ["Full Stack", "React", "Node.js"],
      gradient: "from-blue-500 to-cyan-500",
      link: "https://day70-nu.vercel.app",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop&q=80"
    },
    {
      title: "AI Textbook Digital Product",
      description: "Interactive AI-powered textbook platform leveraging intelligent systems for enhanced learning experiences",
      tags: ["AI", "Next.js", "Education"],
      gradient: "from-orange-500 to-red-500",
      link: "https://ai-textbook-ivory.vercel.app",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop&q=80"
    }
  ];

  const education: Education[] = [
    {
      degree: "ACCA (Association of Chartered Certified Accountants)",
      institution: "Currently Pursuing",
      period: "2023 - Present",
      description: "Pursuing professional accounting qualification while developing expertise in finance, audit, and business management alongside my design and development career."
    },
    {
      degree: "Web Development & Design",
      institution: "Self-Taught & Online Courses",
      period: "2021 - Present",
      description: "Mastered modern web technologies including React, Node.js, Next.js, and UI/UX design principles through continuous learning and hands-on project experience."
    }
  ];

  const skills: Skill[] = [
    {
      category: "Design",
      items: ["UI/UX Design", "Figma", "Adobe XD", "Prototyping", "User Research", "Wireframing"]
    },
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS", "Responsive Design"]
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "MongoDB", "API Development", "Authentication"]
    },
    {
      category: "AI & Tools",
      items: ["AI Agents", "Prompt Engineering", "Git/GitHub", "VS Code", "Vercel"]
    }
  ];

  const testimonials: Testimonial[] = [
    {
      name: "Sarah Johnson",
      role: "Startup Founder, TechFlow Inc.",
      content: "Arman transformed our vision into a stunning, user-friendly platform that exceeded all expectations. His design sense is exceptional, and he truly understands what modern users want. The attention to detail in every interaction made our product stand out in a crowded market. Working with him was an absolute pleasure from start to finish.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Product Manager, Digital Solutions Ltd.",
      content: "Working with Arman was fantastic. He delivers on time, communicates clearly throughout the entire process, and the final product exceeded our expectations in every way. His ability to balance aesthetics with functionality is remarkable. He didn't just build what we asked for - he anticipated needs we didn't even know we had. Highly recommended!",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "E-commerce Owner, Fashion Hub",
      content: "Arman built our e-commerce site from scratch with incredible precision. The attention to detail and user experience is outstanding - our customers love how intuitive the shopping experience is. Since launch, we've seen a 40% increase in sales and significantly reduced cart abandonment. He's not just a developer, he's a true partner in business growth.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-purple-950 to-slate-950 text-white overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
        
        .pixel-font {
          font-family: 'Press Start 2P', cursive;
        }
        
        .glass {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          transition: background-color 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease;
        }
        
        .glow-text {
          text-shadow: 0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3);
        }
        
        .neon-glow {
          box-shadow: 0 0 20px rgba(168, 85, 247, 0.3), 0 0 40px rgba(168, 85, 247, 0.2);
        }
        
        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .hover-lift:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 0 30px rgba(168, 85, 247, 0.4), 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        
        .btn-expand {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .btn-expand:hover {
          transform: scale(1.1);
          box-shadow: 0 0 30px rgba(168, 85, 247, 0.6);
        }
        
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(10px, -10px) rotate(5deg); }
          50% { transform: translate(-10px, 10px) rotate(-5deg); }
          75% { transform: translate(-5px, -5px) rotate(3deg); }
        }
        
        .float-1 {
          animation: float 8s ease-in-out infinite;
        }
        
        .float-2 {
          animation: float 10s ease-in-out infinite;
          animation-delay: -2s;
        }
        
        .float-3 {
          animation: float 12s ease-in-out infinite;
          animation-delay: -4s;
        }
        
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        
        .pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }
      `}</style>

      {/* Floating Background Shapes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 float-1"></div>
        <div className="absolute top-40 right-20 w-80 h-80 bg-pink-500 rounded-full blur-3xl opacity-20 float-2"></div>
        <div className="absolute bottom-20 left-1/3 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 float-3"></div>
        <div className="absolute bottom-40 right-10 w-72 h-72 bg-cyan-500 rounded-full blur-3xl opacity-20 float-1"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-orange-500 rounded-full blur-3xl opacity-15 float-2"></div>
      </div>

      {/* Blur Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-40 backdrop-blur-md bg-black/50"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass shadow-lg' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between relative z-50">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-linear-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center neon-glow">
              <span className="text-white font-bold text-xl">SA</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">Syed Arman Ali</h1>
              <p className="text-xs text-purple-300">UI/UX Designer & Developer</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('about')} className="hover:text-purple-400 transition-colors">About</button>
            <button onClick={() => scrollToSection('education')} className="hover:text-purple-400 transition-colors">Education</button>
            <button onClick={() => scrollToSection('skills')} className="hover:text-purple-400 transition-colors">Skills</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-purple-400 transition-colors">Services</button>
            <button onClick={() => scrollToSection('projects')} className="hover:text-purple-400 transition-colors">Projects</button>
            <button onClick={() => scrollToSection('testimonials')} className="hover:text-purple-400 transition-colors">Testimonials</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-purple-400 transition-colors">Contact</button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden z-50" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass border-t border-white/10 relative z-50">
            <div className="px-6 py-4 space-y-3">
              <button onClick={() => scrollToSection('about')} className="block w-full text-left hover:text-purple-400 py-2">About</button>
              <button onClick={() => scrollToSection('education')} className="block w-full text-left hover:text-purple-400 py-2">Education</button>
              <button onClick={() => scrollToSection('skills')} className="block w-full text-left hover:text-purple-400 py-2">Skills</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left hover:text-purple-400 py-2">Services</button>
              <button onClick={() => scrollToSection('projects')} className="block w-full text-left hover:text-purple-400 py-2">Projects</button>
              <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left hover:text-purple-400 py-2">Testimonials</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left hover:text-purple-400 py-2">Contact</button>
            </div>
          </div>
        )}
      </nav>

      <main id="page-content">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 pb-20">
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="mb-6 inline-flex items-center space-x-2 px-4 py-2 glass rounded-full">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300">Available for Freelance</span>
          </div>
          
          <h1 className="pixel-font text-4xl md:text-6xl lg:text-7xl mb-8 leading-tight glow-text">
            UI/UX Designer &<br />Web Developer
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            ACCA student helping startups and businesses design and build modern, eye-catching digital products with a focus on <span className="text-purple-400 font-semibold">UX</span> and <span className="text-pink-400 font-semibold">scalability</span>.
          </p>
          
          <button 
            onClick={() => scrollToSection('contact')}
            className="btn-expand inline-flex items-center space-x-3 px-8 py-4 bg-linear-to-r from-purple-600 to-pink-600 rounded-full font-semibold neon-glow"
          >
            <span>Let's Work Together</span>
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-purple-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <h2 className="pixel-font text-3xl md:text-5xl mb-12 text-center glow-text">About Me</h2>
          <div className="glass rounded-3xl p-8 md:p-12 hover-lift">
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-6">
              I'm a <span className="text-purple-400 font-semibold">UI/UX Designer</span> and <span className="text-pink-400 font-semibold">Web Developer</span> with a strong creative foundation and a passion for building meaningful digital experiences. My journey started with design — experimenting, learning, and sharing my work online — which led me to grow a design-focused Instagram account to <span className="text-cyan-400 font-semibold">5,000+ followers</span>, purely through consistent creativity and visual storytelling.
            </p>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-6">
              Over time, I've worked on multiple design and web projects, refining my ability to create interfaces that are not only visually striking but also intuitive and user-focused. I believe <span className="text-orange-400 font-semibold">good design is where aesthetics meet usability</span>.
            </p>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-6">
              As my curiosity grew, I expanded into development, learning <span className="text-purple-400 font-semibold">Node.js</span> and modern web technologies to better understand how products are built end-to-end. This naturally led me to explore <span className="text-pink-400 font-semibold">AI</span>, where I've built AI agents and experimented with intelligent systems to solve real problems and automate workflows.
            </p>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              Beyond personal projects, I've also had the opportunity to <span className="text-cyan-400 font-semibold">teach an entire batch web development and design</span>, helping others understand both creative and technical aspects of building digital products. I'm continuously learning, experimenting, and building — combining design thinking, development skills, and emerging technologies to create modern, scalable, and impactful digital solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-32 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center mb-12">
            <BookOpen className="w-10 h-10 text-purple-400 mr-4" />
            <h2 className="pixel-font text-3xl md:text-5xl glow-text">Education</h2>
          </div>
          <div className="space-y-6">
            {education.map((edu: Education, index: number) => (
              <div key={index} className="glass rounded-2xl p-8 hover-lift">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-purple-300 mb-2">{edu.degree}</h3>
                    <p className="text-lg text-cyan-400">{edu.institution}</p>
                  </div>
                  <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                    {edu.period}
                  </span>
                </div>
                <p className="text-slate-400 leading-relaxed">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center mb-12">
            <Code className="w-10 h-10 text-purple-400 mr-4" />
            <h2 className="pixel-font text-3xl md:text-5xl glow-text">Skills & Expertise</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill: Skill, index: number) => (
              <div key={index} className="glass rounded-2xl p-8 hover-lift">
                <div className="flex items-center mb-4">
                  <Award className="w-6 h-6 text-purple-400 mr-3" />
                  <h3 className="text-2xl font-bold text-purple-300">{skill.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item: string) => (
                    <span key={item} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center mb-12">
            <Briefcase className="w-10 h-10 text-purple-400 mr-4" />
            <h2 className="pixel-font text-3xl md:text-5xl glow-text">Services</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service: Service, index: number) => {
              const IconComponent = service.icon === 'design' ? Palette : 
                                   service.icon === 'code' ? Monitor : 
                                   service.icon === 'rocket' ? Rocket : Smartphone;
              return (
                <div key={index} className="glass rounded-2xl p-8 hover-lift">
                  <div className="w-16 h-16 bg-linear-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-6 neon-glow">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-purple-300">{service.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="pixel-font text-3xl md:text-5xl mb-12 text-center glow-text">Selected Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project: Project, index: number) => (
              <div key={index} className="glass rounded-2xl overflow-hidden hover-lift group cursor-pointer" onClick={() => project.link && window.open(project.link, '_blank')}>
                <div className={`h-48 bg-linear-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                  {project.image && (
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-300"
                    />
                  )}
                  <div className="absolute inset-0 bg-linear-to-br from-black/40 to-black/60 group-hover:from-black/60 group-hover:to-black/80 transition-all duration-300"></div>
                  <ExternalLink className="w-12 h-12 text-white z-10 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 glow-text">{project.title}</h3>
                  <p className="text-slate-400 mb-4 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag: string) => (
                      <span key={tag} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-medium border border-purple-500/30">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center mb-12">
            <Users className="w-10 h-10 text-purple-400 mr-4" />
            <h2 className="pixel-font text-3xl md:text-5xl glow-text">Client Testimonials</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial: Testimonial, index: number) => (
              <div key={index} className="glass rounded-2xl p-8 hover-lift flex flex-col">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 leading-relaxed mb-6 italic grow">"{testimonial.content}"</p>
                <div className="border-t border-white/10 pt-4 mt-auto">
                  <p className="text-purple-300 font-bold text-lg">{testimonial.name}</p>
                  <p className="text-slate-400 text-sm mt-1">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="pixel-font text-3xl md:text-5xl mb-6 glow-text">Let's Connect</h2>
          <p className="text-xl text-slate-300 mb-12">
            Interested in working together? Reach out and let's discuss your project.
          </p>
          
          <div className="glass rounded-3xl p-8 md:p-12 mb-12 hover-lift">
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3">
                <Mail className="w-5 h-5 text-purple-400" />
                <a href="mailto:syedarmanali387@gmail.com" className="text-lg hover:text-purple-400 transition-colors">
                  syedarmanali387@gmail.com
                </a>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Linkedin className="w-5 h-5 text-purple-400" />
                <a href="https://www.linkedin.com/in/syed-arman-ali-8682712b4/" target="_blank" rel="noopener noreferrer" className="text-lg hover:text-purple-400 transition-colors">
                  linkedin.com/in/syed-arman-ali
                </a>
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-6">
            <a href="mailto:syedarmanali387@gmail.com" className="w-14 h-14 bg-linear-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center btn-expand neon-glow">
              <Mail className="w-6 h-6 text-white" />
            </a>
            <a href="https://www.linkedin.com/in/syed-arman-ali-8682712b4/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-linear-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center btn-expand neon-glow">
              <Linkedin className="w-6 h-6 text-white" />
            </a>
            <a href="https://github.com/syedARMANali28" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-linear-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center btn-expand neon-glow">
              <Github className="w-6 h-6 text-white" />
            </a>
          </div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="glass border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-slate-400">© 2026 • Syed Arman Ali • UI/UX Designer & Web Developer</p>
        </div>
      </footer>
    </div>
  );
}