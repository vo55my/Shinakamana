import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiAlertTriangle } from "react-icons/fi";

export default function ClearAllConfirmationModal({
  open,
  playlistCount,
  onConfirm,
  onCancel,
}) {
  // Animation variants untuk backdrop
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  // Animation variants untuk modal content
  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 30,
        duration: 0.5,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: -20,
      transition: {
        duration: 0.2,
        ease: "easeIn",
      },
    },
  };

  // Animation untuk button hover
  const buttonVariants = {
    hover: {
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <motion.div
            className="bg-[#1a1a2f] border border-[#543864] rounded-xl max-w-md w-full p-6"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <motion.div
                  animate={{ rotate: [0, -5, 0] }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <FiAlertTriangle className="text-[#FFBD69]" />
                </motion.div>
                Clear Entire Playlist
              </h3>
              <motion.button
                onClick={onCancel}
                className="text-white/60 hover:text-white transition-colors"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <FiX className="text-lg" />
              </motion.button>
            </div>

            <div className="mb-6">
              <p className="text-white/70 mb-3">
                Are you sure you want to clear your entire playlist? This action
                will remove all{" "}
                <strong className="text-[#FFBD69]">
                  {playlistCount} anime
                </strong>{" "}
                from your collection.
              </p>
              <p className="text-white/50 text-sm">
                This action cannot be undone. All your saved anime will be
                permanently deleted.
              </p>
            </div>

            <div className="flex space-x-3">
              <motion.button
                onClick={onConfirm}
                className="flex-1 py-2 bg-[#FF6363] text-white rounded-lg hover:bg-[#ff5252] transition-colors duration-300 font-medium"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Clear All ({playlistCount} anime)
              </motion.button>
              <motion.button
                onClick={onCancel}
                className="flex-1 py-2 bg-[#543864] text-white rounded-lg hover:bg-[#4a3157] transition-colors duration-300"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
