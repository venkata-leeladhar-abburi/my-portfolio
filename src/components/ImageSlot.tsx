/** A framed image, or a labelled placeholder until a real file is added. */
export default function ImageSlot({ src, alt, label }: { src: string | null; alt: string; label: string }) {
  if (src) return <img className="slot-img" src={src} alt={alt} loading="lazy" />;
  return (
    <div className="slot-empty" role="img" aria-label={`${alt} (image coming soon)`}>
      <span className="slot-label">{label}</span>
    </div>
  );
}
