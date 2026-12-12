import './MapLink.css';

interface MapLinkProps {
  href: string;
  label: string;
  venueName: string;
}

export function MapLink({ href, label, venueName }: MapLinkProps) {
  return (
    <a
      className="location-map-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${venueName} — ${label} (Google Maps)`}
    >
      <svg
        className="location-map-link__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 21s-6.5-5.6-6.5-11.2a6.5 6.5 0 1 1 13 0C18.5 15.4 12 21 12 21Z" />
        <circle cx="12" cy="9.8" r="2.3" />
      </svg>
      <span>{label}</span>
    </a>
  );
}
