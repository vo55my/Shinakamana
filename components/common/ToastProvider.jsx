// components/CustomToaster.jsx
"use client";

import { Toaster, toast } from "react-hot-toast";
import { FiCheck, FiX, FiAlertCircle, FiInfo, FiTrash2 } from "react-icons/fi";

// Custom toast element untuk success
const SuccessToast = ({ t, message }) => (
  <div
    className={`${
      t.visible ? "animate-enter" : "animate-leave"
    } max-w-md w-full bg-gradient-to-r from-green-900/90 to-green-800/90 backdrop-blur-lg shadow-lg rounded-xl border border-green-600/50 pointer-events-auto flex ring-1 ring-black ring-opacity-5`}
  >
    <div className="flex-1 w-0 p-4">
      <div className="flex items-start">
        <div className="flex-shrink-0 pt-0.5">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <FiCheck className="h-4 w-4 text-white" />
          </div>
        </div>
        <div className="ml-3 flex-1">
          <p className="text-sm font-medium text-white">{message}</p>
        </div>
      </div>
    </div>
    <div className="flex border-l border-green-600/50">
      <button
        onClick={() => toast.dismiss(t.id)}
        className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-green-200 hover:text-white hover:bg-green-700/50 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
      >
        <FiX className="h-5 w-5" />
      </button>
    </div>
  </div>
);

// Custom toast element untuk error
const ErrorToast = ({ t, message }) => (
  <div
    className={`${
      t.visible ? "animate-enter" : "animate-leave"
    } max-w-md w-full bg-gradient-to-r from-red-900/90 to-red-800/90 backdrop-blur-lg shadow-lg rounded-xl border border-red-600/50 pointer-events-auto flex ring-1 ring-black ring-opacity-5`}
  >
    <div className="flex-1 w-0 p-4">
      <div className="flex items-start">
        <div className="flex-shrink-0 pt-0.5">
          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
            <FiAlertCircle className="h-4 w-4 text-white" />
          </div>
        </div>
        <div className="ml-3 flex-1">
          <p className="text-sm font-medium text-white">{message}</p>
        </div>
      </div>
    </div>
    <div className="flex border-l border-red-600/50">
      <button
        onClick={() => toast.dismiss(t.id)}
        className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-red-200 hover:text-white hover:bg-red-700/50 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-200"
      >
        <FiX className="h-5 w-5" />
      </button>
    </div>
  </div>
);

// Custom toast element untuk info (remove from playlist)
const InfoToast = ({ t, message }) => (
  <div
    className={`${
      t.visible ? "animate-enter" : "animate-leave"
    } max-w-md w-full bg-gradient-to-r from-blue-900/90 to-blue-800/90 backdrop-blur-lg shadow-lg rounded-xl border border-blue-600/50 pointer-events-auto flex ring-1 ring-black ring-opacity-5`}
  >
    <div className="flex-1 w-0 p-4">
      <div className="flex items-start">
        <div className="flex-shrink-0 pt-0.5">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <FiInfo className="h-4 w-4 text-white" />
          </div>
        </div>
        <div className="ml-3 flex-1">
          <p className="text-sm font-medium text-white">{message}</p>
        </div>
      </div>
    </div>
    <div className="flex border-l border-blue-600/50">
      <button
        onClick={() => toast.dismiss(t.id)}
        className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-blue-200 hover:text-white hover:bg-blue-700/50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
      >
        <FiX className="h-5 w-5" />
      </button>
    </div>
  </div>
);

const ClearAllToast = ({ t, message }) => (
  <div
    className={`${
      t.visible ? "animate-enter" : "animate-leave"
    } max-w-md w-full bg-gradient-to-r from-purple-900/95 to-purple-800/95 backdrop-blur-xl shadow-2xl rounded-2xl border border-purple-500/60 pointer-events-auto flex ring-2 ring-purple-500/20 transition-all duration-300 transform`}
    style={{
      transform: t.visible ? "translateX(0)" : "translateX(calc(100% + 20px))",
      opacity: t.visible ? 1 : 0,
    }}
  >
    <div className="flex-1 w-0 p-5">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
            <FiTrash2 className="h-5 w-5 text-white" />
          </div>
        </div>
        <div className="ml-4 flex-1">
          <p className="text-sm font-semibold text-white">{message}</p>
          <p className="mt-1 text-sm text-purple-100">
            Playlist cleared successfully!
          </p>
        </div>
      </div>
    </div>
    <div className="flex border-l border-purple-500/40">
      <button
        onClick={() => toast.dismiss(t.id)}
        className="w-12 border border-transparent rounded-none rounded-r-2xl flex items-center justify-center text-sm font-medium text-purple-100 hover:text-white hover:bg-purple-700/60 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
        aria-label="Close notification"
      >
        <FiX className="h-4 w-4" />
      </button>
    </div>
  </div>
);

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      gutter={12}
      containerClassName="!top-4 !right-4"
      toastOptions={{
        duration: 2000,
        style: {
          background: "transparent",
          color: "#fff",
          boxShadow: "none",
          padding: 0,
          margin: 0,
          maxWidth: "none",
        },
      }}
    >
      {(t) => {
        // Determine which custom toast to render based on type and message content
        if (
          t.message?.includes("Cleared") &&
          t.message?.includes("anime from playlist")
        ) {
          return <ClearAllToast t={t} message={t.message} />;
        }

        switch (t.type) {
          case "success":
            return <SuccessToast t={t} message={t.message} />;
          case "error":
            return <ErrorToast t={t} message={t.message} />;
          case "info":
            // Check if it's a remove operation by message content
            if (
              t.message?.includes("removed") ||
              t.message?.includes("dihapus")
            ) {
              return <RemoveToast t={t} message={t.message} />;
            }
            return <InfoToast t={t} message={t.message} />;
          default:
            return <SuccessToast t={t} message={t.message} />;
        }
      }}
    </Toaster>
  );
}
