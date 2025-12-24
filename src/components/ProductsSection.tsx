import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import ringImg from "@/assets/product-ring.jpg";
import braceletImg from "@/assets/product-bracelet.jpg";
import pendantImg from "@/assets/product-pendant.jpg";

const products = [
  {
    image: ringImg,
    name: "Sacred Destiny Ring",
    benefit: "Aligns your life path energy and attracts abundance",
    price: "₹2,999",
    number: "7",
  },
  {
    image: braceletImg,
    name: "Prosperity Bracelet",
    benefit: "Channels positive vibrations for success and wealth",
    price: "₹1,999",
    number: "8",
  },
  {
    image: pendantImg,
    name: "Celestial Pendant",
    benefit: "Protects your aura and enhances spiritual awareness",
    price: "₹2,499",
    number: "9",
  },
];

const ProductsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="products" className="relative py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-4" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block font-raleway text-secondary uppercase tracking-widest text-sm mb-4">
            Sacred Collection
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Blessed</span>{" "}
            <span className="text-gradient-gold">Spiritual Jewelry</span>
          </h2>
          <p className="font-raleway text-muted-foreground text-lg">
            Each piece is energized with numerological vibrations and blessed to
            enhance your spiritual journey.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="relative glass-card rounded-2xl overflow-hidden border border-border/50 transition-all duration-500 hover:border-secondary/50 hover:shadow-2xl hover:shadow-secondary/20">
                {/* Number badge */}
                <div className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm border border-secondary/30 flex items-center justify-center">
                  <span className="font-cinzel text-secondary font-bold">
                    {product.number}
                  </span>
                </div>

                {/* Image Container */}
                <div className="relative h-72 overflow-hidden">
                  <motion.div
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </motion.div>

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

                  {/* Glow effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-secondary/10" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-secondary" />
                    <span className="font-raleway text-xs text-secondary uppercase tracking-wider">
                      Energized & Blessed
                    </span>
                  </div>

                  <h3 className="font-cinzel text-xl font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors duration-300">
                    {product.name}
                  </h3>

                  <p className="font-raleway text-sm text-muted-foreground mb-4">
                    {product.benefit}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="font-cinzel text-2xl font-bold text-secondary">
                      {product.price}
                    </span>
                    <Button variant="mystical" size="sm">
                      Inquire Now
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button variant="heroOutline" size="lg">
            View Complete Collection
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
