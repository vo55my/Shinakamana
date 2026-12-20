import React from "react";
import { motion } from "framer-motion";

export default function EmptyState({ icon, title, description, actions }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
      },
    },
  };

  return (
    <motion.div
      className="text-center h-full flex flex-col justify-center items-center px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="mx-auto mb-6">{icon}</div>

      <motion.h3
        className="text-2xl font-bold text-white/80 mb-4"
        variants={itemVariants}
      >
        {title}
      </motion.h3>

      <motion.p
        className="text-white/60 mb-8 max-w-md mx-auto"
        variants={itemVariants}
      >
        {description}
      </motion.p>

      {actions && (
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={containerVariants}
        >
          {React.Children.map(actions, (action, index) => (
            <div key={index}>{action}</div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
