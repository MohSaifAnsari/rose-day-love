import { motion } from "framer-motion";
import { FaHeart, FaKissWinkHeart } from "react-icons/fa";
import { GiRose } from "react-icons/gi";

const bgIcons = [FaHeart, GiRose, FaKissWinkHeart];

export default function PageThree({ my, her }) {
  return (
    <motion.div
      className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden
      bg-gradient-to-br from-[#240916] via-[#7a1438] to-[#b1124a]"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      {/* 🌸 FULL SCREEN BACKGROUND ICONS */}
      <div className="absolute inset-0">
        {[...Array(28)].map((_, i) => {
          const Icon = bgIcons[i % bgIcons.length];
          return (
            <motion.div
              key={i}
              className="absolute text-pink-300/20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${20 + Math.random() * 35}px`,
              }}
              animate={{
                y: [0, -25, 0],
                x: [0, 15, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 7 + Math.random() * 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Icon />
            </motion.div>
          );
        })}
      </div>

      {/* 💍 MAIN CONTENT */}
      <motion.h1
        className="relative z-10 text-4xl md:text-6xl font-extrabold text-rose-200 drop-shadow-3d leading-tight"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        Will You Always Be Mine
        <br />
        <span className="text-rose-300">💍</span>
      </motion.h1>

      <motion.p
        className="relative z-10 mt-8 text-lg md:text-xl text-pink-100 leading-relaxed max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Thank you{" "}
        <span className="text-rose-300 font-semibold">{her}</span>,
        <br />
        for coming into my life.
        <br />
        You turned simple moments
        <br />
        into a beautiful love story.
      </motion.p>

      <motion.h2
        className="relative z-10 mt-10 text-2xl md:text-4xl font-bold text-rose-300"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        I Love You, My Sweetheart
      </motion.h2>

      <motion.p
        className="relative z-10 mt-6 text-lg text-rose-100"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Forever yours,
        <br />
        <span className="font-semibold text-rose-200">{my}</span>
      </motion.p>
    </motion.div>
  );
}
