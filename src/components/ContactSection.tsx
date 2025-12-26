import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";

const inputBase =
  "w-full px-4 py-3 rounded-lg bg-input border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-raleway text-foreground placeholder:text-muted-foreground";

const fadeLeft = {
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0 },
};

const fadeRight = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
};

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

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    toast({
      title: "Message sent",
      description: "We’ll reach out within 24 hours.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent pointer-events-none" />

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            variants={fadeLeft}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.55 }}
          >
            <span className="font-raleway text-secondary uppercase tracking-widest text-sm mb-4 inline-block">
              Get in Touch
            </span>

            <h2 className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to explore
              <br />
              <span className="text-gradient-gold">your sacred numbers?</span>
            </h2>

            <p className="font-raleway text-muted-foreground text-lg mb-8">
              Reach out for personal consultations or inquiries about our
              spiritually energized jewelry.
            </p>

            <div className="space-y-4">
              <ContactLink
                href="https://wa.me/919876543210"
                icon={MessageCircle}
                title="WhatsApp"
                value="+91 98765 43210"
                accent="green"
              />

              <ContactLink
                href="tel:+919876543210"
                icon={Phone}
                title="Phone"
                value="+91 98765 43210"
              />

              <ContactLink
                href="mailto:sacred@numerology.com"
                icon={Mail}
                title="Email"
                value="sacred@numerology.com"
                accent="primary"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            variants={fadeRight}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-8 border border-border/50"
            >
              <h3 className="font-cinzel text-2xl font-semibold mb-6">
                Send a message
              </h3>

              <div className="space-y-5">
                <input
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={inputBase}
                />

                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputBase}
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone (optional)"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputBase}
                  />
                </div>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={inputBase}
                >
                  <option value="">What are you interested in?</option>
                  <option value="life-path">Life Path Reading</option>
                  <option value="name">Name Numerology</option>
                  <option value="business">Business Numerology</option>
                  <option value="marriage">Marriage Compatibility</option>
                  <option value="jewelry">Sacred Jewelry</option>
                </select>

                <textarea
                  name="message"
                  rows={4}
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputBase} resize-none`}
                />

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Send message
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

/* Small helper */
const ContactLink = ({
  href,
  icon: Icon,
  title,
  value,
  accent,
}: {
  href: string;
  icon: any;
  title: string;
  value: string;
  accent?: "green" | "primary";
}) => (
  <motion.a
    href={href}
    whileHover={{ x: 4 }}
    className="flex items-center gap-4 p-4 glass-card rounded-xl border border-border/50 hover:border-secondary/50 transition-colors group"
  >
    <div
      className={`w-12 h-12 rounded-full flex items-center justify-center ${
        accent === "green"
          ? "bg-green-500/20"
          : accent === "primary"
          ? "bg-primary/20"
          : "bg-secondary/20"
      }`}
    >
      <Icon className="w-6 h-6 text-secondary" />
    </div>

    <div>
      <h4 className="font-cinzel font-medium group-hover:text-secondary transition-colors">
        {title}
      </h4>
      <p className="font-raleway text-sm text-muted-foreground">{value}</p>
    </div>
  </motion.a>
);
