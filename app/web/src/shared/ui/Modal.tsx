import './Modal.scss';

type Props = { open: boolean;title?: string;onClose: () => void;width?: number;children: React.ReactNode;};

export default function Modal({ open, title, onClose, children }: Props) {
  if (!open) return null;

  return (
    <div className="modalOverlay" onMouseDown={onClose}>
      <div className="modalBox" onMouseDown={(e) => e.stopPropagation()}>
        {title ? (
          <div className="modalHeader">
            <div className="modalTitle">{title}</div>
            <button className="modalClose" type="button" onClick={onClose}>
              ×
            </button>
          </div>
        ) : null}

        <div className="modalBody">{children}</div>
      </div>
    </div>
  );
}
