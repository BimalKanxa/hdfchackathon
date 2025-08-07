import { Heart, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/BimalKanxa',
      label: 'GitHub'
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/bimal-sharma-994489236',
      label: 'LinkedIn'
    },
    {
      icon: Mail,
      href: 'mailto:sharmabimal2003@gmail.com',
      label: 'Email'
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          {/* Logo/Name */}
          <button
            onClick={scrollToTop}
            className="font-mono font-bold text-xl gradient-text mb-4 hover:scale-105 transition-transform"
          >
            Bimal Sharma
          </button>
          
          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-8 mb-8">
            {['About', 'Experience', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  const element = document.querySelector(`#${item.toLowerCase()}`);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-8">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="border-t border-border pt-8">
            <p className="text-muted-foreground">
              © {currentYear} Bimal Sharma. Made with{' '}
              <Heart className="inline h-4 w-4 text-red-500 mx-1" />{' '}
              and lots of coffee.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Designed & built with React, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;