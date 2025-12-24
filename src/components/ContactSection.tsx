import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />

      <div className="container mx-auto px-4" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block font-raleway text-secondary uppercase tracking-widest text-sm mb-4">
              Begin Your Journey
            </span>
            <h2 className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-foreground">Ready to Discover</span>
              <br />
              <span className="text-gradient-gold">Your Sacred Numbers?</span>
            </h2>
            <p className="font-raleway text-muted-foreground text-lg mb-8">
              Take the first step towards aligning your destiny. Book a personal
              consultation or inquire about our blessed spiritual jewelry.
            </p>

            {/* Contact methods */}
            <div className="space-y-4 mb-8">
              <motion.a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 glass-card rounded-xl border border-border/50 hover:border-secondary/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <h4 className="font-cinzel text-foreground font-medium group-hover:text-secondary transition-colors">
                    WhatsApp
                  </h4>
                  <p className="font-raleway text-sm text-muted-foreground">
                    +91 98765 43210
                  </p>
                </div>
              </motion.a>

              <motion.a
                href="tel:+919876543210"
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 glass-card rounded-xl border border-border/50 hover:border-secondary/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-cinzel text-foreground font-medium group-hover:text-secondary transition-colors">
                    Phone
                  </h4>
                  <p className="font-raleway text-sm text-muted-foreground">
                    +91 98765 43210
                  </p>
                </div>
              </motion.a>

              <motion.a
                href="mailto:sacred@numerology.com"
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 glass-card rounded-xl border border-border/50 hover:border-secondary/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary-glow" />
                </div>
                <div>
                  <h4 className="font-cinzel text-foreground font-medium group-hover:text-secondary transition-colors">
                    Email
                  </h4>
                  <p className="font-raleway text-sm text-muted-foreground">
                    sacred@numerology.com
                  </p>
                </div>
              </motion.a>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-8 border border-border/50"
            >
              <h3 className="font-cinzel text-2xl font-semibold text-foreground mb-6">
                Send a Message
              </h3>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-raleway text-sm text-muted-foreground mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-raleway text-foreground placeholder:text-muted-foreground"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-raleway text-sm text-muted-foreground mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-raleway text-foreground placeholder:text-muted-foreground"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-raleway text-sm text-muted-foreground mb-2"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-raleway text-foreground placeholder:text-muted-foreground"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block font-raleway text-sm text-muted-foreground mb-2"
                  >
                    Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-raleway text-foreground"
                  >
                    <option value="">Select a service</option>
                    <option value="life-path">Life Path Reading</option>
                    <option value="name">Name Numerology</option>
                    <option value="business">Business Numerology</option>
                    <option value="marriage">Marriage Compatibility</option>
                    <option value="jewelry">Sacred Jewelry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-raleway text-sm text-muted-foreground mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-raleway text-foreground placeholder:text-muted-foreground resize-none"
                    placeholder="Tell us about your inquiry..."
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Begin Your Journey
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
