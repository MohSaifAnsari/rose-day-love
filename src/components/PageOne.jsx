import { motion } from "framer-motion";
import HeartRain from "./HeartRain";

export default function PageOne({ next, my, her }) {
  return (
    <motion.div
      className="h-screen flex flex-col justify-center items-center text-center px-4"
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -100 }}
    >
      <HeartRain />

      <motion.h1
        className="text-4xl md:text-6xl font-extrabold text-rose-200 drop-shadow-3d"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        🌹 Happy Rose Day 🌹
      </motion.h1>

      <p className="mt-4 text-lg text-pink-200">
        {her}, you are the most beautiful rose in my life 💕
      </p>

      <motion.button
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        onClick={next}
        className="mt-10 bg-rose-500 px-8 py-3 rounded-full shadow-xl"
      >
        Continue 💘
      </motion.button>
    </motion.div>
  );
}
