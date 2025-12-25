import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "./ui/button";
import FloatingNumbers from "./FloatingNumbers";
import SacredGeometry from "./SacredGeometry";

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  
  // Parallax effects for different layers
  const bgY = useTransform(scrollY, [0, 300], [0, 100]);
  const contentY = useTransform(scrollY, [0, 300], [0, 50]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Plain dark brown background with parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-background"
      />

      {/* Sacred Geometry Animation - with parallax */}
      <motion.div style={{ y: useTransform(scrollY, [0, 300], [0, 80]) }}>
        <SacredGeometry />
      </motion.div>

      {/* Floating Numbers - with parallax */}
      <motion.div style={{ y: useTransform(scrollY, [0, 300], [0, 60]) }}>
        <FloatingNumbers />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 container mx-auto px-4 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-cinzel text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <motion.span
              className="text-foreground inline-block"
              whileHover={{ scale: 1.05, color: "#d4af37" }}
              transition={{ duration: 0.3 }}
            >
              Align Your Numbers.
            </motion.span>
            <br />
            <motion.span
              className="text-gradient-gold inline-block"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              Align Your Destiny.
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-raleway text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Discover the ancient wisdom of numerology and harness the power of
            sacred numbers. Transform your life with personalized readings and
            blessed spiritual jewelry.
          </motion.p>

          {/* CTA Buttons with micro-interactions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Button variant="hero" size="xl" asChild>
                <a href="#products" className="cursor-pointer">
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Explore Sacred Jewelry
                  </motion.span>
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats with staggered animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { number: "15+", label: "Years Experience" },
              { number: "5000+", label: "Lives Transformed" },
              { number: "9", label: "Sacred Numbers" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "rgba(212, 175, 55, 0.1)",
                }}
              >
                <motion.div
                  className="font-cinzel text-2xl md:text-3xl font-bold text-secondary"
                  whileHover={{ color: "#d4af37" }}
                >
                  {stat.number}
                </motion.div>
                <div className="font-raleway text-xs md:text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

    </section>
  );
};

export default HeroSection;
