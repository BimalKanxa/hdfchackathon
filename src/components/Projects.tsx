import { Github, ExternalLink, Code, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import ecommerceImage from '../assets/ecommerce-project.png';
import taskManagementImage from '../assets/audiosight.png';
import weatherImage from '../assets/weather-project.jpg';

const Projects = () => {
  const projects = [
    {
      title: 'Thaluwa - NorthEast Cultural eCommerce Platform',
      description: 'Co-founded and developed a regional eCommerce platform promoting Northeast traditional clothing and products. Achieved 1000+ users in the first 30 days with full-stack architecture and secure payment processing.',
      image: ecommerceImage,
      technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'Razorpay', 'Digital Ocean'],
      github: 'https://github.com/BimalKanxa',
      live: 'https://thaluwa.com',
      featured: true
    },
    {
      title: 'AudioSight - Assistive Audiobook App',
      description: 'Assistive audiobook application for the visually impaired using OCR and TTS. Features text extraction from images, natural-sounding speech conversion, and adjustable playback speeds with mobile-friendly accessibility design.',
      image: taskManagementImage,
      technologies: ['React', 'Express.js', 'Python', 'OCR', 'Text-to-Speech', 'MongoDB'],
      github: 'https://github.com/BimalKanxa',
      live: '#',
      featured: true
    },
    {
      title: 'Connect 4 - Real-time Multiplayer Game',
      description: 'Production-grade real-time multiplayer game with WebSockets, smart bot fallback, and comprehensive analytics. Features reconnection logic for disconnected players and Kafka-based event tracking.',
      image: weatherImage,
      technologies: ['React', 'Node.js', 'Socket.IO', 'PostgreSQL', 'Kafka', 'Docker'],
      github: 'https://github.com/BimalKanxa/Connect4_backend',
      live: 'https://emitrr-connect4-backend-assignment.vercel.app',
      featured: false
    },
    {
      title: 'Automated Vehicle Parking System',
      description: 'Hackathon project developed at Technophilia 3.0 to efficiently manage and automate parking processes, reducing human intervention and minimizing parking congestion.',
      image: '/api/placeholder/600/400',
      technologies: ['System Design', 'Automation', 'IoT', 'Python'],
      github: 'https://github.com/BimalKanxa/SmartCityParking',
      live: '#',
      featured: false
    },
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio website showcasing projects and skills with smooth animations, responsive design, and modern UI built with React and TypeScript.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive Design'],
      github: 'https://github.com/BimalKanxa',
      live: 'https://bimalsharma.vercel.app',
      featured: false
    },
    {
      title: 'University Club Management',
      description: 'Web application for managing coding club activities, organizing competitions, and facilitating student mentorship programs at Cotton University.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express.js'],
      github: 'https://github.com/BimalKanxa',
      live: '#',
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for development.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold mb-8 text-center">Featured Projects</h3>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <Card key={index} className="card-elevated group overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button size="sm" variant="secondary" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button size="sm" variant="secondary" asChild>
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-3 text-primary">{project.title}</h4>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-sm bg-secondary rounded-full text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-4">
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" asChild>
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-center">Other Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Card key={index} className="card-elevated group">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Code className="h-6 w-6" />
                    </div>
                    <div className="flex space-x-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Github className="h-5 w-5" />
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                  
                  <h4 className="text-lg font-semibold mb-2 text-primary">{project.title}</h4>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 text-xs bg-secondary rounded text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 text-xs text-muted-foreground">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-6">
            Want to see more of my work?
          </p>
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com/BimalKanxa" target="_blank" rel="noopener noreferrer">
              <Github className="h-5 w-5 mr-2" />
              View All on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
