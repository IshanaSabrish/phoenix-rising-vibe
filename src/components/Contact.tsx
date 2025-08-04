import { Mail, Phone, MapPin, Send, MessageSquare, Calendar } from "lucide-react";
import { useEffect, useRef } from 'react';

const Contact = () => {
  const splineRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hide Spline watermark if it appears
    const hideSplineWatermark = () => {
      const watermarks = document.querySelectorAll('[class*="spline"], [id*="spline"], [class*="watermark"]');
      watermarks.forEach(el => {
        if (el instanceof HTMLElement) {
          el.style.display = 'none';
          el.style.visibility = 'hidden';
        }
      });
    };

    // Initial hide
    hideSplineWatermark();
    
    // Set up a mutation observer to catch dynamically added elements
    const observer = new MutationObserver(hideSplineWatermark);
    if (containerRef.current) {
      observer.observe(document.body, { childList: true, subtree: true });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Spline Background */}
      <div className="fixed inset-0 w-screen h-screen pointer-events-none -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/60 z-10"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <iframe
            src="https://my.spline.design/genkubgreetingrobot-ihDCDtmeipESiKSIFmWeIY7Q/"
            className="w-full h-full max-w-4xl mx-auto"
            title="3D Robot Greeting"
            style={{
              border: 'none',
              pointerEvents: 'none',
              transform: 'scale(1.5)',
              transformOrigin: 'center',
              opacity: 0.8
            }}
            ref={splineRef}
          ></iframe>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            GET IN TOUCH
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to join the Phoenix community? Let's connect and explore how we can help you rise to new heights.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="phoenix-card">
              <h3 className="text-2xl font-bold text-primary mb-6">Connect With Us</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/20">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground">contact@phoenixclub.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/20">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-phoenix-orange/20">
                    <MapPin className="w-6 h-6 text-phoenix-orange" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground">Innovation Hub, Tech District</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button className="phoenix-card text-center space-y-3 hover:scale-105 transition-transform duration-300">
                <MessageSquare className="w-8 h-8 text-primary mx-auto" />
                <p className="font-semibold text-foreground">Live Chat</p>
                <p className="text-sm text-muted-foreground">Get instant support</p>
              </button>
              
              <button className="phoenix-card text-center space-y-3 hover:scale-105 transition-transform duration-300">
                <Calendar className="w-8 h-8 text-accent mx-auto" />
                <p className="font-semibold text-foreground">Schedule Meet</p>
                <p className="text-sm text-muted-foreground">Book a session</p>
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="phoenix-card">
            <h3 className="text-2xl font-bold text-primary mb-6">Send us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-300"
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-300"
                    placeholder="Your last name"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-300"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-300"
                  placeholder="What's this about?"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-300 resize-none"
                  placeholder="Tell us more about your inquiry..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="hero-button w-full group flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;