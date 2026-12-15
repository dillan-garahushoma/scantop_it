import { useRef } from "react";
import { ZONES } from "./zones";
import { GEOMETRY, SCENE_IMAGE } from "./geometry";

export default function WorkplaceStage({ activeId, selectedId, onPreview, onEndPreview, onSelect }) {
  const buttons = useRef({});
  const active = activeId && GEOMETRY[activeId];

  function selectArea(id) {
    const button = buttons.current[id];
    button?.focus({ preventScroll: true });
    onSelect(id, button);
  }

  return (
    <div
      className="workplace-stage"
      data-active={activeId || undefined}
      data-selected={selectedId || undefined}
      style={{
        "--workplace-scene": `url("${SCENE_IMAGE}")`,
        "--workplace-spot-x": active ? `${active.x}%` : "50%",
        "--workplace-spot-y": active ? `${active.y}%` : "50%",
      }}
    >
      <div className="workplace-scene-layers">
        <img
          className="workplace-scene-image"
          src={SCENE_IMAGE}
          alt="Office cutaway showing desks, a meeting room, a server closet, backup power and an entrance camera."
          width="1600"
          height="800"
          loading="lazy"
          decoding="async"
        />
        <span className="workplace-spotlight" aria-hidden="true" />
      </div>

      <svg className="workplace-zones" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
        {ZONES.map(({ id }) => (
          <polygon
            key={id}
            points={GEOMETRY[id].points}
            onPointerEnter={event => onPreview(id, event)}
            onPointerLeave={() => onEndPreview(id)}
            onClick={() => selectArea(id)}
          />
        ))}
      </svg>

      {ZONES.map(zone => {
        const { x, y } = GEOMETRY[zone.id];
        const selected = selectedId === zone.id;
        return (
          <button
            key={zone.id}
            type="button"
            className="workplace-hotspot"
            ref={button => { buttons.current[zone.id] = button; }}
            aria-label={zone.situation}
            aria-expanded={selected}
            aria-controls={selected ? `workplace-detail-${zone.id}` : undefined}
            data-highlighted={activeId === zone.id || undefined}
            style={{ left: `${x}%`, top: `${y}%` }}
            onPointerEnter={event => onPreview(zone.id, event)}
            onPointerLeave={() => onEndPreview(zone.id)}
            onClick={event => onSelect(zone.id, event.currentTarget, event.detail === 0)}
          >
            <span className="workplace-hotspot-dot" aria-hidden="true" />
            <span className="workplace-hotspot-label" aria-hidden="true">{zone.chip}</span>
          </button>
        );
      })}
    </div>
  );
}
