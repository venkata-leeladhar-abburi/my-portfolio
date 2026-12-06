/** Design-tool ruler strip with a label every 100px. */
export default function Ruler() {
  return (
    <div className="ruler" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <span key={i} style={{ left: (i + 1) * 100 }}>
          {(i + 1) * 100}
        </span>
      ))}
    </div>
  );
}
