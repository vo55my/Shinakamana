import toast from "react-hot-toast";

export function useToastProvider() {
  const success = (message) => {
    toast.success(message, {
      duration: 2000,
    });
  };

  const error = (message) => {
    toast.error(message, {
      duration: 2000,
    });
  };

  const info = (message) => {
    toast(message, {
      duration: 2000,
      icon: "ℹ️",
    });
  };

  const remove = (message) => {
    toast(message, {
      duration: 2000,
      icon: "🗑️",
    });
  };

  return {
    success,
    error,
    info,
    remove,
    dismiss: toast.dismiss,
  };
}
