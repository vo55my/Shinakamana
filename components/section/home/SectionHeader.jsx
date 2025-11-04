import React from "react";
import { motion } from "framer-motion";

const headerVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const lineVariants = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: {
    scaleY: 1,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "backOut",
    },
  },
};

export default function SectionHeader({
  icon,
  title,
  subtitle,
  color = "#FF6363",
}) {
  return (
    <motion.div
      className="flex items-center space-x-3 sm:space-x-4 mb-4 md:mb-0"
      variants={headerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <motion.div
        className={`w-2 h-8 sm:h-12`}
        style={{ background: color, borderRadius: "9999px" }}
        variants={lineVariants}
      ></motion.div>
      <div>
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-black text-white flex items-center space-x-2 sm:space-x-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          {icon}
          <span>{title}</span>
        </motion.h2>
        {subtitle && (
          <motion.p
            className="text-white/70 mt-1 sm:mt-2 text-sm sm:text-base"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
