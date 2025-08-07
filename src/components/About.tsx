import { Code, Zap, Users, Trophy } from 'lucide-react';

const About = () => {
  const skills = [
    { category: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C/C++', 'SQL'] },
    { category: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'HTML/CSS', 'WebSockets'] },
    { category: 'Backend', items: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'REST APIs'] },
    { category: 'Tools & Technologies', items: ['Docker', 'Kafka', 'Socket.IO', 'GitHub', 'Vercel', 'Firebase'] },
  ];

  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and well-documented code'
    },
    {
      icon: Zap,
      title: 'Fast Learner',
      description: 'Quick to adapt to new technologies and frameworks'
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Excellent collaboration and communication skills'
    },
    {
      icon: Trophy,
      title: 'Problem Solver',
      description: 'Passionate about solving complex technical challenges'
    }
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* About Text */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a passionate Master's student in Computer Applications at Cotton University with hands-on 
              experience in full-stack development. As a co-founder of Thaluwa, I've built and scaled 
              real-world applications that serve thousands of users.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              My expertise spans from modern web technologies like React and Node.js to system design 
              and real-time applications. I enjoy solving complex problems and building applications 
              that make a meaningful impact on people's lives.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-6 mt-12">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <highlight.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{highlight.title}</h3>
                    <p className="text-sm text-muted-foreground">{highlight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-center lg:text-left">Technical Skills</h3>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {skills.map((skillGroup, index) => (
                <div key={index} className="card-elevated">
                  <h4 className="font-semibold text-primary mb-4">{skillGroup.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 text-sm bg-secondary rounded-full text-secondary-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;