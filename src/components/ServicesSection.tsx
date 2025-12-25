import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Compass, Fingerprint, Building2, Heart } from "lucide-react";

const services = [
  {
    icon: Compass,
    number: "1",
    title: "Life Path Number",
    description:
      "Discover your core purpose and the path you were destined to walk. Understand your strengths, challenges, and life lessons.",
    color: "from-primary to-primary-glow",
  },
  {
    icon: Fingerprint,
    number: "2",
    title: "Name Numerology",
    description:
      "Unlock the hidden power within your name. Learn how your name vibration influences your destiny and relationships.",
    color: "from-secondary to-accent",
  },
  {
    icon: Building2,
    number: "3",
    title: "Business Numerology",
    description:
      "Align your business with cosmic energies. Find the perfect name, launch dates, and strategies for prosperity.",
    color: "from-accent to-secondary",
  },
  {
    icon: Heart,
    number: "4",
    title: "Marriage Compatibility",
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
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative"
            >
              <motion.div
                className="relative glass-card rounded-2xl p-8 border border-border/50 overflow-hidden transition-all duration-500 hover:border-secondary/50 hover:shadow-xl hover:shadow-secondary/10"
                whileHover={{ borderColor: "rgba(212, 175, 55, 0.5)" }}
              >
                {/* Number watermark with parallax */}
                <motion.span
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="absolute -top-4 -right-4 font-cinzel text-[120px] font-bold text-secondary/5 leading-none select-none group-hover:text-secondary/10 transition-colors duration-500"
                >
                  {service.number}
                </motion.span>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-5`}
                  />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <motion.div
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center mb-6"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <service.icon className="w-7 h-7 text-secondary" />
                  </motion.div>

                  <h3 className="font-cinzel text-xl md:text-2xl font-semibold text-foreground mb-3 group-hover:text-secondary transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="font-raleway text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  {/* Learn more link with micro-interactions */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ x: 5 }}
                    className="mt-6 inline-flex items-center gap-2 text-secondary font-medium cursor-pointer group/link"
                  >
                    <motion.span
                      whileHover={{ letterSpacing: "0.05em" }}
                    >
                      Learn More
                    </motion.span>
                    <motion.svg
                      className="w-4 h-4 transition-transform group-hover/link:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      whileHover={{ rotate: 90 }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </motion.svg>
                  </motion.div>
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
