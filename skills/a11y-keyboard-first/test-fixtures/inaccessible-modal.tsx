// VIOLATION: Clickable div, icon-only button without aria-label, no Escape handler
export function Modal({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal">
      <div onClick={onClose}>×</div>
      <span>Confirm action</span>
    </div>
  );
}
