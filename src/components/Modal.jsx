// src/components/Modal.jsx
import { useEffect } from 'react';

export default function Modal({ onClose, children }) {
  // Fermer avec la touche Échap
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        {children}
      </div>
    </div>
  );
}
