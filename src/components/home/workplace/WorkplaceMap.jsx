import { workplaceCapabilities, workplaceCoordinates } from "./capabilities";

export default function WorkplaceMap({ activeIndex, onSelect }) {
  const activePoint = workplaceCoordinates[workplaceCapabilities[activeIndex].id];

  return (
    <figure className="workplace-map">
      <div className="workplace-scene">
        <picture>
          <source
            type="image/webp"
            srcSet="/assets/experiences/office-cutaway-960.webp 960w, /assets/experiences/office-cutaway-1672.webp 1672w"
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) calc(100vw - 64px), (max-width: 1240px) 65vw, 800px"
          />
          <img
            src="/assets/experiences/office-cutaway.png"
            width="1672"
            height="941"
            loading="lazy"
            decoding="async"
            alt="Isometric office cutaway with a reception desk, glass meeting room, entrance camera, ceiling access point, shared printer and open equipment rack."
          />
        </picture>
        <div className="workplace-pins" role="group" aria-label="Workplace map locations">
          {workplaceCapabilities.map((capability, index) => {
            const { x, y } = workplaceCoordinates[capability.id];
            return (
              <button
                key={capability.id}
                type="button"
                className="workplace-pin"
                aria-label={`${capability.label}: ${capability.location}`}
                aria-pressed={index === activeIndex}
                aria-controls="workplace-details"
                onClick={() => onSelect(index)}
                style={{ "--pin-x": x * 100 + "%", "--pin-y": y * 100 + "%" }}
              >
                <span aria-hidden="true">{index + 1}</span>
              </button>
            );
          })}
        </div>
        <div className="workplace-mobile-pin" aria-hidden="true" style={{
          "--pin-x": activePoint.x * 100 + "%",
          "--pin-y": activePoint.y * 100 + "%",
        }}>
          <span>{activeIndex + 1}</span>
        </div>
      </div>
      <figcaption>Conceptual workplace illustration</figcaption>
    </figure>
  );
}
