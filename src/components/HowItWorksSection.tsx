import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calculator, BookOpen, Sparkles, Trophy } from "lucide-react";

const steps = [
  {
    icon: Calculator,
    number: "01",
    title: "Calculate Your Numbers",
    description:
      "We analyze your birth date and name to reveal your core numerological profile.",
  },
  {
    icon: BookOpen,
    number: "02",
    title: "Decode the Patterns",
    description:
      "Ancient wisdom meets modern interpretation to uncover hidden meanings in your numbers.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Receive Guidance",
    description:
      "Personalized insights and recommendations aligned with your unique numeric vibrations.",
  },
  {
    icon: Trophy,
    number: "04",
    title: "Transform Your Life",
    description:
      "Apply the sacred knowledge to unlock abundance, love, and purpose in your journey.",
  },
];

const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute left-0 top-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
      <div className="absolute right-0 top-1/2 w-1/2 h-px bg-gradient-to-l from-transparent via-secondary/30 to-transparent" />

      <div className="container mx-auto px-4" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block font-raleway text-secondary uppercase tracking-widest text-sm mb-4">
            The Sacred Process
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">How Numerology</span>{" "}
            <span className="text-gradient-gold">Transforms Lives</span>
          </h2>
          <p className="font-raleway text-muted-foreground text-lg">
            A journey of self-discovery through the ancient science of numbers.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-secondary/50 via-primary/50 to-secondary/50 hidden md:block" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex items-center gap-8 mb-12 last:mb-0 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Content Card */}
              <div
                className={`flex-1 glass-card rounded-2xl p-6 border border-border/50 hover:border-secondary/50 transition-all duration-300 ${
                  index % 2 === 0 ? "md:text-right" : "md:text-left"
                }`}
              >
                <span className="font-cinzel text-4xl font-bold text-secondary/30">
                  {step.number}
                </span>
                <h3 className="font-cinzel text-xl font-semibold text-foreground mt-2 mb-2">
                  {step.title}
                </h3>
                <p className="font-raleway text-muted-foreground">
                  {step.description}
                </p>
              </div>

              {/* Center Icon */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="relative z-10 w-16 h-16 rounded-full bg-card border-2 border-secondary flex items-center justify-center glow-gold shrink-0"
              >
                <step.icon className="w-7 h-7 text-secondary" />
              </motion.div>

              {/* Spacer for layout */}
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>

        {/* Floating numbers decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <motion.span
              key={num}
              className="absolute font-cinzel text-6xl text-secondary/5"
              style={{
                left: `${num * 10}%`,
                top: `${(num * 20) % 80}%`,
              }}
              animate={{ opacity: [0.02, 0.08, 0.02] }}
              transition={{ duration: 4, repeat: Infinity, delay: num * 0.3 }}
            >
              {num}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
