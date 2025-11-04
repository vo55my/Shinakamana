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

  const iconVariants = {
    hidden: {
      opacity: 0,
      scale: 0.5,
      rotate: -180,
    },
    visible: {
      opacity: 0.5,
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20,
        duration: 0.8,
      },
    },
    hover: {
      scale: 1.1,
      rotate: 5,
      opacity: 0.8,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const buttonVariants = {
    hidden: {
      opacity: 0,
      y: 10,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  return (
    <motion.div
      className="text-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="mx-auto mb-6"
        variants={iconVariants}
        whileHover="hover"
      >
        {icon}
      </motion.div>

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
            <motion.div
              key={index}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              custom={index}
            >
              {action}
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
