import { motion } from "framer-motion";
import { Sparkles, Instagram, Facebook, Youtube, Twitter } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 border-t border-border/30 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Spiritual Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-cinzel text-xl md:text-2xl text-muted-foreground italic max-w-2xl mx-auto">
            "Numbers are the Universal language offered by the deity to humans as confirmation of the truth."
          </p>
          <span className="font-raleway text-sm text-secondary mt-4 block">
            — St. Augustine of Hippo
          </span>
        </motion.div>

        {/* Main footer content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Logo and description */}
          <div>
            <a href="#home" className="flex items-center gap-2 mb-4 group">
              <Sparkles className="w-6 h-6 text-secondary group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-cinzel text-xl font-semibold text-gradient-gold">
                Sacred Numbers
              </span>
            </a>
            <p className="font-raleway text-muted-foreground text-sm leading-relaxed">
              Unlock the ancient wisdom of numerology and align your life with
              cosmic energies. Transform your destiny through the power of
              sacred numbers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cinzel text-lg font-semibold text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {["About", "Services", "Products", "Testimonials", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="font-raleway text-muted-foreground hover:text-secondary transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-cinzel text-lg font-semibold text-foreground mb-4">
              Connect With Us
            </h4>
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: "#" },
                { icon: Facebook, href: "#" },
                { icon: Youtube, href: "#" },
                { icon: Twitter, href: "#" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full glass-card border border-border/50 flex items-center justify-center hover:border-secondary/50 hover:text-secondary transition-colors"
                  aria-label={`Social link ${index + 1}`}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-raleway text-sm text-muted-foreground">
            © {currentYear} Sacred Numbers. All rights reserved.
          </p>

          {/* Animated sacred numbers */}
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <motion.span
                key={num}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: num * 0.2,
                }}
                className="font-cinzel text-sm text-secondary/60"
              >
                {num}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
