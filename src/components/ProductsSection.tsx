import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "./ui/button";

import ringImg from "@/assets/product2.png";
import ringImg2 from "@/assets/card3.jpg";

const products = [
  {
    image:
      "https://i.pinimg.com/736x/10/ef/ee/10efeecada0c206d3831012b17500733.jpg",
    name: "Sacred Destiny Ring",
    benefit: "Aligns your life path energy and attracts abundance",
    price: "₹2,999",
    number: "7",
  },
  {
    image: ringImg,
    name: "Prosperity Bracelet",
    benefit: "Channels positive vibrations for success and wealth",
    price: "₹1,999",
    number: "8",
  },
  {
    image: ringImg2,
    name: "Celestial Pendant",
    benefit: "Protects your aura and enhances spiritual awareness",
    price: "₹2,499",
    number: "9",
  },
];

// 🔮 Image vertical movement variants
const imageVariants = {
  initial: { y: 0 },
  hover: { y: -24 }, // moves image upward
};

const ProductsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });
  const { scrollY } = useScroll();

  const bgParallax = useTransform(scrollY, [0, 500], [0, 60]);

  return (
    <section
      id="products"
      className="relative py-28 overflow-hidden bg-[#120608]"
    >
      {/* Background */}
      <motion.div
        style={{ y: bgParallax }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,#2b0f16_0%,#120608_55%,#090304_100%)]"
      />

      <div ref={ref} className="relative container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="block font-raleway text-secondary uppercase tracking-widest text-sm mb-4">
            Sacred Collection
          </span>

          <h2 className="font-cinzel text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Blessed</span>{" "}
            <span className="text-gradient-gold">Spiritual Jewelry</span>
          </h2>

          <p className="font-raleway text-muted-foreground text-lg">
            Each piece is energized with numerological vibrations and divine
            intention.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              {/* Card */}
              <motion.div
                initial="initial"
                whileHover="hover"
                className="relative rounded-2xl overflow-hidden bg-[#240b11] border border-secondary/20 hover:border-secondary/50 shadow-xl transition-all"
              >
                {/* Golden Aura */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15),transparent_60%)] pointer-events-none"
                />

                {/* Number Badge */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#120608] border border-secondary flex items-center justify-center"
                >
                  <span className="font-cinzel font-bold text-secondary">
                    {product.number}
                  </span>
                </motion.div>

                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <Sparkles className="w-4 h-4 text-secondary" />
                    </motion.div>
                    <span className="text-xs uppercase tracking-wider text-secondary">
                      Energized & Blessed
                    </span>
                  </div>

                  <h3 className="font-cinzel text-xl font-semibold text-white mb-2">
                    {product.name}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4">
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
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-16"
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
