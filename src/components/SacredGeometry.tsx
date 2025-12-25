import { motion } from "framer-motion";

const SacredGeometry = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Outer rotating ring */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 400 400" className="w-full h-full opacity-40">
          <circle
            cx="200"
            cy="200"
            r="180"
            fill="none"
            stroke="hsl(45 80% 50%)"
            strokeWidth="0.5"
          />
          <circle
            cx="200"
            cy="200"
            r="150"
            fill="none"
            stroke="hsl(45 80% 50%)"
            strokeWidth="0.3"
          />
          <circle
            cx="200"
            cy="200"
            r="120"
            fill="none"
            stroke="hsl(45 80% 50%)"
            strokeWidth="0.3"
          />
          {/* Sacred geometry lines */}
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <line
              key={angle}
              x1="200"
              y1="20"
              x2="200"
              y2="380"
              stroke="hsl(45 80% 50%)"
              strokeWidth="0.3"
              transform={`rotate(${angle} 200 200)`}
            />
          ))}
        </svg>
      </motion.div>

      {/* Inner counter-rotating ring */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2"
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 400 400" className="w-full h-full opacity-30">
          <polygon
            points="200,20 380,300 20,300"
            fill="none"
            stroke="hsl(45 80% 50%)"
            strokeWidth="0.5"
          />
          <polygon
            points="200,380 20,100 380,100"
            fill="none"
            stroke="hsl(45 80% 50%)"
            strokeWidth="0.5"
          />
        </svg>
      </motion.div>

      {/* Pulsing glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/30 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

export default SacredGeometry;
