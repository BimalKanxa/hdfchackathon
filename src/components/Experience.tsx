import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import { Card } from './ui/card';

const Experience = () => {
  const experiences = [
    {
      title: 'Co-Founder & Full Stack Developer',
      company: 'Thaluwa',
      location: 'Remote',
      duration: 'Jan 2024 - Present',
      description: [
        'Co-founded and developed a regional eCommerce platform promoting Northeast traditional clothing and products',
        'Built scalable full-stack architecture using React, Node.js, Express, and MongoDB',
        'Implemented secure payment processing with Razorpay and JWT authentication',
        'Achieved 1000+ users within the first 30 days, demonstrating strong product-market fit',
        'Designed responsive UI with Tailwind CSS and deployed on Digital Ocean',
        'Managed full-stack development lifecycle from ideation to production deployment'
      ],
      technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'Razorpay', 'Digital Ocean']
    },
    {
      title: 'President',
      company: 'CodeByte - Coding Club, Cotton University',
      location: 'Cotton University',
      duration: 'May 2025 - Present',
      description: [
        'Leading and organizing intra-university coding competitions to promote problem-solving culture',
        'Mentoring students in competitive programming and web development',
        'Facilitating workshops and collaborating with tech professionals for guest speaker sessions',
        'Building a community of passionate developers within the university'
      ],
      technologies: ['Leadership', 'Community Building', 'Event Management', 'Mentoring']
    },
    {
      title: 'Hackathon Participant',
      company: 'Technophilia 3.0',
      location: 'Royal Global University, Guwahati',
      duration: 'Oct 2024',
      description: [
        'Participated in inter-college hackathon organized by Royal Global University',
        'Developed automated vehicle parking system to efficiently manage parking processes',
        'Implemented solution to reduce human intervention and minimize parking congestion',
        'Worked in a team environment under time constraints to deliver a working prototype'
      ],
      technologies: ['System Design', 'Automation', 'Team Collaboration', 'Rapid Prototyping']
    }
  ];

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      school: 'Cotton University',
      location: 'Guwahati, Assam',
      duration: 'Aug 2024 - Jun 2026',
      gpa: '8.4/10',
      relevant: ['Object Oriented Programming', 'Database Management Systems', 'Data Structures & Algorithms', 'Operating Systems', 'Computer Networks', 'Machine Learning', 'Network Security', 'C/C++ Programming']
    }
  ];

  return (
    <section id="experience" className="section-padding bg-secondary/20">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Experience */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-8">Work Experience</h3>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <Card key={index} className="card-elevated">
                  <div className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-semibold text-primary">{exp.title}</h4>
                        <p className="text-lg font-medium">{exp.company}</p>
                      </div>
                      <div className="text-sm text-muted-foreground mt-2 sm:mt-0 sm:text-right">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {exp.duration}
                        </div>
                        <div className="flex items-center mt-1">
                          <MapPin className="h-4 w-4 mr-1" />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                    
                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-muted-foreground flex items-start">
                          <span className="h-2 w-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Education</h3>
            {education.map((edu, index) => (
              <Card key={index} className="card-elevated">
                <div className="p-6">
                  <h4 className="text-lg font-semibold text-primary mb-2">{edu.degree}</h4>
                  <p className="font-medium mb-1">{edu.school}</p>
                  <div className="text-sm text-muted-foreground mb-2">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {edu.location}
                    </div>
                    <div className="flex items-center mt-1">
                      <Calendar className="h-4 w-4 mr-1" />
                      {edu.duration}
                    </div>
                  </div>
                  
                  <p className="text-sm font-medium text-success mb-4">GPA: {edu.gpa}</p>
                  
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Relevant Coursework:</p>
                    <div className="flex flex-wrap gap-1">
                      {edu.relevant.map((course, courseIndex) => (
                        <span
                          key={courseIndex}
                          className="px-2 py-1 text-xs bg-secondary rounded text-secondary-foreground"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;