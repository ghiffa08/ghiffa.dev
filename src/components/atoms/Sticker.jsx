export function Sticker({ name, src = `/stickers/${name}.svg`, className = '' }) {
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      loading="lazy"
      decoding="async"
      className={`vinyl-sticker ${className}`}
    />
  );
}
