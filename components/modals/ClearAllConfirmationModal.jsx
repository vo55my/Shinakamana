import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiAlertTriangle } from "react-icons/fi";
import { useModalAccessibility } from "./useModalAccessibility";

export default function ClearAllConfirmationModal({
  open,
  playlistCount,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useModalAccessibility(open, onCancel);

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
          onClick={(event) => {
            if (event.target === event.currentTarget) onCancel();
          }}
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <motion.div
            ref={dialogRef}
            className="bg-[#1a1a2f] border border-[#543864] rounded-xl max-w-md w-full p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-playlist-dialog-title"
            tabIndex={-1}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex items-center justify-between mb-4">
              <h3
                id="clear-playlist-dialog-title"
                className="text-xl font-bold text-white flex items-center gap-2"
              >
                <motion.div
                  animate={{ rotate: [0, -5, 0] }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <FiAlertTriangle className="text-[#FFBD69]" />
                </motion.div>
                Clear Entire Playlist
              </h3>
              <motion.button
                type="button"
                onClick={onCancel}
                className="min-h-11 min-w-11 grid place-items-center rounded-lg text-white/60 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                aria-label="Close dialog"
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
              <p className="text-white/60 text-sm">
                This action cannot be undone. All your saved anime will be
                permanently deleted.
              </p>
            </div>

            <div className="flex space-x-3">
              <motion.button
                type="button"
                onClick={onConfirm}
                className="flex-1 min-h-11 py-2 bg-[#FF6363] text-[#0f0f1f] rounded-lg hover:bg-[#ff5252] transition-colors duration-300 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a2f]"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Clear All ({playlistCount} anime)
              </motion.button>
              <motion.button
                type="button"
                onClick={onCancel}
                className="flex-1 min-h-11 py-2 bg-[#543864] text-white rounded-lg hover:bg-[#4a3157] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a2f]"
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
