import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronUp } from "react-icons/fi";

export default function ScrollToTopButton({ show, onClick }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          onClick={onClick}
          className="fixed bottom-24 right-6 z-50 rounded-xl bg-gradient-to-r from-[#FF6363] to-[#FFBD69] p-3 text-[#0f0f1f] shadow-2xl transition-all duration-300 hover:scale-110 lg:bottom-6"
          aria-label="Scroll to top"
          initial={{
            opacity: 0,
            scale: 0.5,
            y: 20,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.5,
            y: 20,
          }}
          whileHover={{
            scale: 1.1,
            rotate: 5,
          }}
          whileTap={{
            scale: 0.9,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 25,
          }}
        >
          <motion.div
            animate={{ y: [0, -2, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FiChevronUp size={20} />
          </motion.div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
