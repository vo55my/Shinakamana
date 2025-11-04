import React from "react";
import { motion } from "framer-motion";

const skeletonVariants = {
  initial: { opacity: 0.6 },
  animate: {
    opacity: [0.6, 1, 0.6],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function LoadingSkeleton({
  count = 10,
  type = "card",
  className = "",
}) {
  if (type === "rank") {
    return (
      <div className={`space-y-4 ${className}`}>
        {Array.from({ length: count }).map((_, i) => (
          <motion.div
            key={i}
            className="h-24 bg-[#543864]/40 rounded-xl"
            variants={skeletonVariants}
            initial="initial"
            animate="animate"
            custom={i}
          ></motion.div>
        ))}
      </div>
    );
  }
  // default: card
  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 ${className}`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="h-48 bg-[#543864]/40 rounded-xl"
          variants={skeletonVariants}
          initial="initial"
          animate="animate"
          transition={{ delay: i * 0.1 }}
        ></motion.div>
      ))}
    </div>
  );
}
