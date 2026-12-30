import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

export function Modal({ children, onClose, label }: { children: ReactNode; onClose: () => void; label: string }) {
  // Each pop-up lands at its own slightly wrong angle, always at least 1 degree off.
  const [tilt] = useState(() => (Math.random() < 0.5 ? -1 : 1) * (1 + Math.random() * 1.4));
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ '--tilt': `${tilt}deg` } as CSSProperties} role="dialog" aria-modal="true" aria-label={label}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
