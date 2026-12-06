/** The curved slope at the side of a folder tab. `flip` mirrors it for the left side. */
export default function Slant({ flip, className }: { flip?: boolean; className?: string }) {
  return (
    <svg className={`slant ${className ?? ""}`} viewBox="0 0 80 72" preserveAspectRatio="none" aria-hidden="true">
      <path
        d={flip ? "M80 0 L44.2 36 L18.9 63 L17.4 64.3 C12.5 68.7 6.5 71.4 0 72 L80 72 Z" : "M0 0 L35.8 36 L61.1 63 L62.6 64.3 C67.5 68.7 73.5 71.4 80 72 L0 72 Z"}
        fill="currentColor"
      />
    </svg>
  );
}
