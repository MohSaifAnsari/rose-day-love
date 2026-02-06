import { motion } from "framer-motion";

export default function HeartRain() {
  return (
    <>
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl"
          initial={{ y: -50, x: Math.random() * window.innerWidth, opacity: 0 }}
          animate={{ y: window.innerHeight + 100, opacity: 1 }}
          transition={{ duration: 6 + Math.random() * 3, repeat: Infinity }}
        >
          💖
        </motion.div>
      ))}
    </>
  );
}
