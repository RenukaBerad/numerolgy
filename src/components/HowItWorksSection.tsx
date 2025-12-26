import { motion, useScroll, useTransform } from "framer-motion";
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
      "Ancient wisdom meets modern interpretation to uncover hidden meanings.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Receive Guidance",
    description:
      "Personalized insights aligned with your unique numeric vibrations.",
  },
  {
    icon: Trophy,
    number: "04",
    title: "Transform Your Life",
    description:
      "Apply sacred knowledge to unlock abundance, love, and purpose.",
  },
];

const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });
  const { scrollYProgress } = useScroll({ target: ref });

  // Timeline fill animation
  const lineFill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative py-28 overflow-hidden bg-[#3a1412]">
      {/* Dark brown ambient gradient */}
      {/* Dark brown → maroon ambient background */}
<div className="absolute inset-0 bg-gradient-to-b from-[#2a120d]/90 via-[#1a0f08] to-[#120806]" />


      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="block font-raleway text-secondary uppercase tracking-widest text-sm mb-4">
            The Sacred Process
          </span>

          <h2 className="font-cinzel text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">How Numerology</span>{" "}
            <span className="text-gradient-gold">Transforms Lives</span>
          </h2>

          <p className="font-raleway text-muted-foreground text-lg">
            A guided journey through the ancient science of numbers.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Static timeline */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-secondary/20 hidden md:block" />

          {/* Animated timeline fill */}
          <motion.div
            style={{ height: lineFill }}
            className="absolute left-1/2 top-0 w-px bg-gradient-to-b from-yellow-400 via-orange-400 to-red-500 hidden md:block origin-top"
          />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: index * 0.15,
                  duration: 0.6,
                  ease: "easeOut",
                }}
                className={`relative flex items-center gap-10 mb-16 ${
                  index % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                }`}
              >
                {/* Step Card */}
                <motion.div
                  whileHover={{
                    y: -6,
                    boxShadow: "0 20px 50px rgba(212,175,55,0.15)",
                  }}
                  transition={{ type: "spring", stiffness: 180, damping: 22 }}
                  className={`flex-1 rounded-2xl p-8 bg-[#241309]/90 border border-secondary/20 ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <span className="font-cinzel text-5xl font-bold text-secondary/20">
                    {step.number}
                  </span>

                  <h3 className="font-cinzel text-2xl text-foreground mt-3 mb-3">
                    {step.title}
                  </h3>

                  <p className="font-raleway text-muted-foreground">
                    {step.description}
                  </p>
                </motion.div>

                {/* Icon Node */}
                <motion.div
                  className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center border-2 border-secondary bg-[#1a0f08]"
                  animate={{
                    boxShadow: [
                      "0 0 0 rgba(212,175,55,0)",
                      "0 0 20px rgba(212,175,55,0.35)",
                      "0 0 0 rgba(212,175,55,0)",
                    ],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.4,
                  }}
                >
                  <Icon className="w-7 h-7 text-secondary" />
                </motion.div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>

        {/* Floating sacred numbers (mobile-safe) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <motion.span
              key={num}
              className="absolute font-cinzel text-7xl text-secondary/5"
              style={{
                left: `${num * 9}%`,
                top: `${(num * 17) % 80}%`,
              }}
              animate={{
                opacity: [0.02, 0.06, 0.02],
                y: [0, -16, 0],
              }}
              transition={{
                duration: 12 + num,
                repeat: Infinity,
                ease: "easeInOut",
              }}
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
