import { useRef } from 'react';

export function DraggableItem({ children, className = '', title = '', ...props }) {
  const drag = useRef(null);

  function start(event) {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
    const item = event.currentTarget;
    const canvas = item.parentElement.getBoundingClientRect();
    const rect = item.getBoundingClientRect();
    const matrix = new DOMMatrixReadOnly(getComputedStyle(item).transform);
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      offsetX: matrix.m41,
      offsetY: matrix.m42,
      left: canvas.left - rect.left,
      right: canvas.right - rect.right,
      top: canvas.top - rect.top,
      bottom: canvas.bottom - rect.bottom
    };
  }

  function move(event) {
    const origin = drag.current;
    if (!origin || origin.id !== event.pointerId) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    const item = event.currentTarget;
    if (!item.hasPointerCapture(event.pointerId)) {
      if (Math.hypot(dx, dy) < 5) return;
      item.setPointerCapture(event.pointerId);
    }
    const x = origin.offsetX + Math.max(origin.left, Math.min(origin.right, dx));
    const y = origin.offsetY + Math.max(origin.top, Math.min(origin.bottom, dy));
    item.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function end(event) {
    if (drag.current?.id === event.pointerId) drag.current = null;
  }

  return (
    <div
      onPointerDown={start}
      onPointerMove={move}
      onPointerLeave={end}
      onPointerUp={end}
      onPointerCancel={end}
      onLostPointerCapture={end}
      className={`draggable-item ${className}`}
      title={title}
      {...props}
    >
      {children}
    </div>
  );
}
