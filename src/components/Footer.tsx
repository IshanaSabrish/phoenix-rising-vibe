import { Github, Twitter, Linkedin, Instagram, ArrowUp } from "lucide-react";
import phoenixLogo from "@/assets/phoenix-logo.png";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src={phoenixLogo} 
                alt="Phoenix Club" 
                className="w-10 h-10 rounded-full"
              />
              <span className="text-xl font-bold text-primary">Phoenix Club</span>
            </div>
            <p className="text-muted-foreground">
              Rising from tradition to create transformative learning experiences in technology and innovation.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors duration-300 glow-effect">
                <Github className="w-5 h-5 text-primary" />
              </button>
              <button className="p-2 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors duration-300 glow-effect">
                <Twitter className="w-5 h-5 text-primary" />
              </button>
              <button className="p-2 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors duration-300 glow-effect">
                <Linkedin className="w-5 h-5 text-primary" />
              </button>
              <button className="p-2 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors duration-300 glow-effect">
                <Instagram className="w-5 h-5 text-primary" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors duration-300">About Us</a></li>
              <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors duration-300">Our Services</a></li>
              <li><a href="#team" className="text-muted-foreground hover:text-primary transition-colors duration-300">Leadership</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Programs</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">Expert Webinars</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">Workshops</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">AI Focus</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">Mentorship</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Community</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">Join Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">Events</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">Newsletter</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">Blog</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2024 Phoenix Club. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="mt-4 sm:mt-0 p-2 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors duration-300 glow-effect"
          >
            <ArrowUp className="w-5 h-5 text-primary" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;