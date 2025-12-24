import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Award, Users, Heart } from "lucide-react";
import numerologistImg from "@/assets/numerologist.jpg";

const stats = [
  { icon: Star, number: "15+", label: "Years of Wisdom" },
  { icon: Users, number: "5,000+", label: "Clients Guided" },
  { icon: Award, number: "50+", label: "Certifications" },
  { icon: Heart, number: "∞", label: "Transformations" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Decorative rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-secondary/20 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 border border-primary/30 rounded-full"
              />

              {/* Image container */}
              <div className="absolute inset-8 rounded-full overflow-hidden border-2 border-secondary/40 glow-gold">
                <img
                  src={numerologistImg}
                  alt="Master Numerologist"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 right-8 bg-card/90 backdrop-blur-lg px-6 py-3 rounded-xl border border-secondary/30 glow-gold"
              >
                <span className="font-cinzel text-secondary font-semibold">Master Numerologist</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block font-raleway text-secondary uppercase tracking-widest text-sm mb-4">
              About the Guide
            </span>
            <h2 className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-foreground">Meet Your Spiritual</span>
              <br />
              <span className="text-gradient-gold">Numerology Guide</span>
            </h2>
            <p className="font-raleway text-muted-foreground text-lg mb-6 leading-relaxed">
              With over 15 years of dedicated practice, I have helped thousands
              discover their life path through the sacred art of numerology. My
              journey began when ancient number patterns revealed their profound
              wisdom to me, transforming my understanding of the universe.
            </p>
            <p className="font-raleway text-muted-foreground mb-8 leading-relaxed">
              Each number carries a unique vibration and message. Through
              personalized consultations and blessed jewelry, I guide souls to
              align with their true purpose and unlock the abundance that
              awaits them.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center p-4 glass-card rounded-xl sacred-border"
                >
                  <stat.icon className="w-6 h-6 text-secondary mx-auto mb-2" />
                  <div className="font-cinzel text-2xl font-bold text-foreground">
                    {stat.number}
                  </div>
                  <div className="font-raleway text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
