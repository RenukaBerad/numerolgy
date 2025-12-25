import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Entrepreneur",
    content:
      "The numerology reading changed my perspective completely. I renamed my business based on the guidance and within months, we saw incredible growth. The sacred ring I wear daily keeps me aligned with my purpose.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Software Engineer",
    content:
      "I was skeptical at first, but the accuracy of my life path reading was astounding. Understanding my numbers helped me make better career decisions. The bracelet is my constant reminder of my true potential.",
    rating: 5,
  },
  {
    name: "Meera Patel",
    role: "Artist",
    content:
      "The marriage compatibility reading saved my relationship. We now understand our differences as complementary energies. The pendant has become my source of creative inspiration.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    role: "Business Owner",
    content:
      "After getting my business numerology done, I changed my company's registration date and name. The results have been nothing short of miraculous. I recommend this to every entrepreneur.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const { scrollY } = useScroll();

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Parallax for background
  const bgY = useTransform(scrollY, (value) => value * 0.3);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background glow with parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent"
      />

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
            whileHover={{ scale: 1.1, letterSpacing: "0.25em" }}
          >
            Energy Experiences
          </motion.span>
          <h2 className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Transformed</span>{" "}
            <span className="text-gradient-gold">Lives</span>
          </h2>
          <p className="font-raleway text-muted-foreground text-lg">
            Hear from those who have discovered their true path through sacred
            numerology.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            {/* Main testimonial card */}
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-3xl p-8 md:p-12 border border-border/50 relative overflow-hidden"
              whileHover={{
                borderColor: "rgba(212, 175, 55, 0.5)",
                backgroundColor: "rgba(212, 175, 55, 0.03)",
              }}
            >
              {/* Quote icon with animation */}
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Quote className="absolute top-6 right-6 w-16 h-16 text-secondary/10" />
              </motion.div>

              {/* Stars with stagger animation */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[currentIndex].rating }).map(
                  (_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                      whileHover={{ scale: 1.2, rotate: 360 }}
                    >
                      <Star
                        className="w-5 h-5 fill-secondary text-secondary"
                      />
                    </motion.div>
                  )
                )}
              </div>

              {/* Content */}
              <motion.p
                className="font-raleway text-lg md:text-xl text-foreground/90 leading-relaxed mb-8"
                whileHover={{ color: "#fff" }}
              >
                "{testimonials[currentIndex].content}"
              </motion.p>

              {/* Author with micro-interaction */}
              <motion.div
                className="flex items-center gap-4 cursor-pointer"
                whileHover={{ x: 5 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="font-cinzel text-lg font-bold text-secondary-foreground">
                    {testimonials[currentIndex].name[0]}
                  </span>
                </motion.div>
                <div>
                  <motion.h4
                    className="font-cinzel text-lg font-semibold text-foreground"
                    whileHover={{ color: "#d4af37" }}
                  >
                    {testimonials[currentIndex].name}
                  </motion.h4>
                  <p className="font-raleway text-sm text-muted-foreground">
                    {testimonials[currentIndex].role}
                  </p>
                </div>
              </motion.div>

              {/* Decorative glow */}
              <motion.div
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-secondary/10 blur-3xl"
              />
            </motion.div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <motion.button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full glass-card border border-border/50 flex items-center justify-center hover:border-secondary/50 transition-colors"
                whileHover={{ scale: 1.2, rotate: -90 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </motion.button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "bg-secondary w-6 h-2"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50 w-2 h-2"
                    }`}
                    whileHover={{ scale: 1.5 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <motion.button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full glass-card border border-border/50 flex items-center justify-center hover:border-secondary/50 transition-colors"
                whileHover={{ scale: 1.2, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
