import { motion } from "framer-motion";

export default function PageTwo({ next, my, her }) {
  return (
    <motion.div
      className="h-screen flex flex-col justify-center items-center text-center px-6"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
    >
      <motion.h2
        className="text-3xl md:text-5xl font-bold text-pink-100"
        animate={{ rotate: [0, 2, -2, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
      >
        💞 {my} ❤️ {her} 💞
      </motion.h2>

      <p className="mt-6 text-lg text-rose-200 leading-relaxed">
        Every heartbeat whispers your name 💓  
        Every smile starts with you 😘  
        Every dream ends with us 🧸💖
      </p>

      <div className="text-5xl mt-6">🧸🚗💖✨</div>

      <motion.button
        whileHover={{ scale: 1.15 }}
        onClick={next}
        className="mt-10 bg-pink-600 px-8 py-3 rounded-full"
      >
        One Last Thing 💍
      </motion.button>
    </motion.div>
  );
}
