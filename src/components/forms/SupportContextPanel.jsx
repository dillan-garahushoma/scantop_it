const STORIES = [
  {
    title: "You're in capable hands.",
    text: "You don't need to know what's wrong. That's what we're here for.",
  },
  {
    title: "Let's get you working again.",
    text: 'Understanding the impact helps us identify the right next step.',
  },
  {
    title: 'Leave the technical part to us.',
    text: 'Tell us how to reach you so we can discuss the problem.',
  },
];

export default function SupportContextPanel({ activeStep }) {
  return (
    <figure className="support-companion">
      <img
        src="/assets/editorial/support-preview-expertise.webp"
        srcSet="/assets/editorial/support-preview-expertise-small.webp 560w, /assets/editorial/support-preview-expertise.webp 960w"
        sizes="(max-width: 840px) min(calc(100vw - 40px), 610px), (max-width: 1240px) 38vw, 470px"
        width="960"
        height="1278"
        alt="Technician using a precision tool to repair an open laptop."
        loading="lazy"
        decoding="async"
      />
      <figcaption className="support-companion-caption">
        {STORIES.map(({ title, text }, index) => (
          <div
            key={title}
            className="support-companion-story"
            aria-hidden={index !== activeStep}
          >
            <p className="support-companion-title">{title}</p>
            <p>{text}</p>
          </div>
        ))}
      </figcaption>
    </figure>
  );
}
