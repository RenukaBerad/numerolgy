import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Entrepreneur",
    content:
      "The numerology reading changed my perspective completely. I renamed my business based on the guidance and within months, we saw incredible growth.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Software Engineer",
    content:
      "Understanding my life path number helped me make better career decisions. The insights were subtle yet deeply accurate.",
    rating: 5,
  },
  {
    name: "Meera Patel",
    role: "Artist",
    content:
      "The compatibility reading helped us understand each other with clarity and compassion. It brought peace into my relationship.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const { scrollY } = useScroll();

  const bgY = useTransform(scrollY, [0, 400], [0, 60]);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent"
      />

      <div className="container mx-auto px-4" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="block font-raleway text-secondary uppercase tracking-widest text-sm mb-4">
            Client Experiences
          </span>

          <h2 className="font-cinzel text-3xl md:text-4xl font-bold mb-6">
            <span className="text-foreground">Words That</span>{" "}
            <span className="text-gradient-gold">Matter</span>
          </h2>

          <p className="font-raleway text-muted-foreground text-lg">
            Honest reflections from those guided by sacred numerology.
          </p>
        </motion.div>

        {/* Testimonial Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative glass-card rounded-3xl p-8 md:p-12 border border-border/50"
          >
            {/* Quote icon (static) */}
            <Quote className="absolute top-6 right-6 w-14 h-14 text-secondary/10 pointer-events-none" />


            {/* Rating */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: testimonials[currentIndex].rating }).map(
                (_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-secondary text-secondary"
                  />
                )
              )}
            </div>

            {/* Content */}
            <p className="font-raleway text-lg md:text-xl text-foreground/90 leading-relaxed mb-8">
              “{testimonials[currentIndex].content}”
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                <span className="font-cinzel text-lg font-bold text-secondary">
                  {testimonials[currentIndex].name[0]}
                </span>
              </div>
              <div>
                <h4 className="font-cinzel text-lg font-semibold text-foreground">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="font-raleway text-sm text-muted-foreground">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10 relative z-10">
            <button
              onClick={() =>
                setCurrentIndex(
                  (prev) => (prev - 1 + testimonials.length) % testimonials.length
                )
              }
              className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center hover:border-secondary/50 transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-secondary w-6 h-2"
                      : "bg-muted-foreground/30 w-2 h-2"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() =>
                setCurrentIndex((prev) => (prev + 1) % testimonials.length)
              }
              className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center hover:border-secondary/50 transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
