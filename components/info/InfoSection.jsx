import React from "react";
import { motion } from "framer-motion";

export default function InfoSection({ icon, title, description, note }) {
  // Variants untuk animasi stagger children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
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
    <motion.section
      className="py-12 bg-gradient-to-r from-[#543864] to-[#1a1a2f]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <motion.div variants={itemVariants}>
            {icon &&
              React.cloneElement(icon, {
                className: `${icon.props.className || ""} mx-auto mb-4`,
              })}
          </motion.div>

          <motion.h3
            className="text-2xl font-black text-white mb-4"
            variants={itemVariants}
          >
            {title}
          </motion.h3>

          <motion.p className="text-white/70 mb-6" variants={itemVariants}>
            {description}
          </motion.p>

          {note && (
            <motion.div
              className="text-white/40 text-sm"
              variants={itemVariants}
            >
              {note}
            </motion.div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
