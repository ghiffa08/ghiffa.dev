export function Sticker({ name, src = `/stickers/${name}.svg`, className = '' }) {
  return (
    <span aria-hidden="true" className={`vinyl-sticker ${className}`}>
      <img
        src={src}
        alt=""
        draggable={false}
        loading="lazy"
        decoding="async"
        className="size-full object-contain"
        onLoad={({ currentTarget }) => {
          // Reuse the loaded SVG silhouette so the gloss follows the die-cut edge.
          currentTarget.parentElement.style.setProperty('--sticker-mask', `url("${currentTarget.currentSrc}")`);
        }}
      />
    </span>
  );
}
