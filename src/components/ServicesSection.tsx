import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Compass, Fingerprint, Building2, Heart } from "lucide-react";

const services = [
  {
    icon: Compass,
    number: " ",
    title: "Life Path Number",
    description:
      "Discover your core purpose and the path you were destined to walk. Understand your strengths, challenges, and life lessons.",
    color: "from-primary to-primary-glow",
  },
  {
    icon: Fingerprint,
    number: " ",
    title: "Name Numerology",
    description:
      "Unlock the hidden power within your name. Learn how your name vibration influences your destiny and relationships.",
    color: "from-secondary to-accent",
  },
  {
    icon: Building2,
    number: " ",
    title: "Business Numerology",
    description:
      "Align your business with cosmic energies. Find the perfect name, launch dates, and strategies for prosperity.",
    color: "from-accent to-secondary",
  },
  {
    icon: Heart,
    number: " ",
    title: "Career Numerology",
    description:
      "Discover the sacred mathematics of love. Understand your compatibility and strengthen your partnership.",
    color: "from-primary-glow to-accent",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollY } = useScroll();

  // Parallax for background elements
  const bgRotate = useTransform(scrollY, (value) => value * 0.05);

  return (
    <section id="services" className="relative py-24 overflow-hidden">
      {/* Background decoration with parallax */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          style={{ rotate: useTransform(scrollY, (value) => value * 0.03) }}
          className="absolute top-20 left-20 w-40 h-40 border border-secondary rounded-full"
        />
        <motion.div
          style={{ rotate: useTransform(scrollY, (value) => -value * 0.03) }}
          className="absolute bottom-20 right-20 w-60 h-60 border border-primary rounded-full"
        />
      </div>

      <div className="container mx-auto px-4" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <motion.span
            className="inline-block font-raleway text-secondary uppercase tracking-widest text-sm mb-4"
            whileHover={{ scale: 1.05, letterSpacing: "0.25em" }}
          >
            Sacred Services
          </motion.span>
          <h2 className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Discover Your</span>{" "}
            <span className="text-gradient-gold">Numeric Truth</span>
          </h2>
          <p className="font-raleway text-muted-foreground text-lg">
            Every number holds a sacred vibration. Let me help you decode the
            divine messages hidden within your personal numbers.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
  {services.map((service, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="relative"
    >
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 180, damping: 22 }}
        className="relative rounded-2xl bg-card border border-border/40 px-8 py-9 overflow-hidden hover:border-secondary/40"
      >
        {/* Subtle edge light */}
        <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-transparent" />
        </div>

        {/* Watermark number (very subtle) */}
        <span className="absolute top-6 right-6 font-cinzel text-7xl text-secondary/5 select-none">
          {service.number}
        </span>

        {/* Content */}
        <div className="relative z-10">
          <div className="w-12 h-12 rounded-lg bg-secondary/15 flex items-center justify-center mb-6">
            <service.icon className="w-6 h-6 text-secondary" />
          </div>

          <h3 className="font-cinzel text-xl font-semibold text-foreground mb-3">
            {service.title}
          </h3>

          <p className="font-raleway text-muted-foreground leading-relaxed text-sm">
            {service.description}
          </p>

          {/* CTA */}
          <motion.button
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="mt-6 inline-flex items-center gap-2 text-secondary font-medium text-sm tracking-wide"
          >
            Learn more
            <span className="text-secondary">→</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  ))}
</div>
      </div>
    </section>
  );
};

export default ServicesSection;
