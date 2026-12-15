import { CONTACT } from "@/lib/site-data";

const SOCIAL_ICONS = {
  facebook: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  ),
};

export default function SocialLinks({
  className = "flex flex-wrap items-center gap-4",
  linkClassName = "inline-flex items-center gap-2",
  showHandle = false,
}) {
  return (
    <div className={className}>
      {CONTACT.socials.map((social) => (
        <a
          key={social.id}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className={linkClassName}
        >
          {SOCIAL_ICONS[social.id]}
          <span>
            {social.name}
            {showHandle && social.id === "x" ? ` (${social.handle})` : ""}
          </span>
        </a>
      ))}
    </div>
  );
}
