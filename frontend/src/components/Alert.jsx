import React, { useEffect } from "react";

function Alert({ type, message, onClose, autoClose = 3000 }) {
  if (!message) return null;

  // Auto-dismiss after `autoClose` ms
  useEffect(() => {
    if (!autoClose || !onClose) return;
    const t = setTimeout(onClose, autoClose);
    return () => clearTimeout(t);
  }, [message, autoClose, onClose]);

  return (
    <div className={`alert alert-${type}`}>
      <span>{type === "success" ? "✅" : "❌"}</span>
      <span style={{ flex: 1 }}>{message}</span>
      {onClose && (
        <button className="alert-close" onClick={onClose} title="Close">×</button>
      )}
    </div>
  );
}

export default Alert;
