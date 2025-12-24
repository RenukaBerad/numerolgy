import { motion } from "framer-motion";

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const FloatingNumbers = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {numbers.map((num, index) => (
        <motion.div
          key={num}
          className="absolute font-cinzel text-secondary/20 font-bold select-none"
          style={{
            fontSize: `${Math.random() * 60 + 40}px`,
            left: `${(index * 11) + 5}%`,
            top: `${Math.random() * 60 + 20}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            rotate: [-5, 5, -5],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 6 + index * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.3,
          }}
        >
          {num}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingNumbers;
