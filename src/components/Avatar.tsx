import { site } from "@/data/site";

/** Round portrait. Shows initials until site.avatar is set. */
export default function Avatar({ className = "" }: { className?: string }) {
  return (
    <span className={`avatar ${className}`}>
      {site.avatar ? <img src={site.avatar} alt={site.fullName} /> : <span className="avatar-initials">VL</span>}
    </span>
  );
}
