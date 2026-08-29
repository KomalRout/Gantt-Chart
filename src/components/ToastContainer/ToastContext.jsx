import PropTypes from "prop-types";
import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-slide-in flex flex-row items-stretch gap-3 overflow-hidden rounded-lg bg-white text-sm font-medium text-black shadow-lg"
          >
            <span
              className={`w-4 ${
                t.type === "success"
                  ? "bg-green-500"
                  : t.type === "error"
                    ? "bg-red-500"
                    : "bg-indigo-500"
              }`}
            ></span>
            <p className="py-3 pr-3">{t.message}</p>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

ToastProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
