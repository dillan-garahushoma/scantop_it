import { useEffect, useReducer, useRef } from "react";
import { ArrowUpRight, ChevronRight, X } from "lucide-react";
import { INITIAL_STATE, workplaceReducer } from "./state";
import { GENERAL_ENQUIRY, RAIL_HEADING, ZONES } from "./zones";
import { GEOMETRY } from "./geometry";
import { hrefFor } from "./intents";
import WorkplaceStage from "./WorkplaceStage";
import "./workplace.css";

export default function ConnectedWorkplace() {
  const [state, dispatch] = useReducer(workplaceReducer, INITIAL_STATE);
  const trigger = useRef(null);
  const action = useRef(null);
  const closeUp = useRef(null);
  const detail = useRef(null);
  const focusAction = useRef(false);

  useEffect(() => {
    if (!state.selectedId) return;
    if (focusAction.current) {
      action.current?.focus({ preventScroll: true });
      focusAction.current = false;
    }
    if (closeUp.current?.getClientRects().length && action.current?.getBoundingClientRect().bottom > window.innerHeight) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      detail.current?.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "instant" : "smooth" });
    }
  }, [state.selectedId]);

  function dismiss() {
    dispatch({ type: "dismiss" });
    trigger.current?.focus({ preventScroll: true });
  }

  function select(id, button, keyboard = false) {
    if (state.selectedId === id) {
      dismiss();
      return;
    }
    trigger.current = button;
    focusAction.current = keyboard;
    dispatch({ type: "select", id });
  }

  function preview(id, event) {
    if (event.pointerType === "mouse") dispatch({ type: "preview", id });
  }

  return (
    <section
      id="workplace"
      aria-labelledby="workplace-heading"
      onKeyDown={event => {
        if (event.key !== "Escape" || !(state.selectedId || state.previewId)) return;
        event.stopPropagation();
        if (state.selectedId) dismiss();
        else dispatch({ type: "dismiss" });
      }}
    >
      <div className="shell">
        <header className="workplace-intro">
          <h2 id="workplace-heading" className="h-section">Everything works better together.</h2>
          <p>From the computers on your desks to the network, power and security behind them. Discover how the pieces of your workplace fit together.</p>
        </header>

        <div className="workplace-layout">
          <div className="workplace-options">
            <h3 id="workplace-options-heading">{RAIL_HEADING}</h3>
            <ul aria-labelledby="workplace-options-heading">
              {ZONES.map(zone => {
                const selected = state.selectedId === zone.id;
                return (
                  <li key={zone.id}>
                    <button
                      type="button"
                      id={`workplace-option-${zone.id}`}
                      className="workplace-choice"
                      aria-expanded={selected}
                      aria-controls={selected ? `workplace-detail-${zone.id}` : undefined}
                      data-preview={state.previewId === zone.id || undefined}
                      onPointerEnter={event => preview(zone.id, event)}
                      onPointerLeave={() => dispatch({ type: "endPreview", id: zone.id })}
                      onClick={event => select(zone.id, event.currentTarget, event.detail === 0)}
                    >
                      <span>{zone.situation}</span>
                      <ChevronRight size={17} aria-hidden="true" />
                    </button>
                    {selected && (
                      <div
                        ref={detail}
                        id={`workplace-detail-${zone.id}`}
                        className="workplace-detail"
                        role="region"
                        aria-labelledby={`workplace-detail-heading-${zone.id}`}
                        data-side={GEOMETRY[zone.id].side}
                      >
                        <div ref={closeUp} className="workplace-detail-image">
                          <img
                            src={GEOMETRY[zone.id].closeUp}
                            alt=""
                            width="720"
                            height="540"
                            decoding="async"
                          />
                        </div>
                        <div className="workplace-detail-body">
                          <h3 id={`workplace-detail-heading-${zone.id}`}>{zone.situation}</h3>
                          <p id={`workplace-advice-${zone.id}`}>{zone.thought}</p>
                          <a
                            ref={action}
                            className="text-action workplace-cta"
                            href={hrefFor(zone.intent)}
                            aria-describedby={`workplace-advice-${zone.id}`}
                          >
                            {zone.cta} <ArrowUpRight size={17} aria-hidden="true" />
                          </a>
                          <button
                            className="workplace-close"
                            type="button"
                            aria-label="Close workplace advice"
                            onClick={dismiss}
                          >
                            <X size={18} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <a className="text-action workplace-enquiry" href={hrefFor(GENERAL_ENQUIRY.intent)}>
              {GENERAL_ENQUIRY.cta} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <WorkplaceStage
            activeId={state.selectedId || state.previewId}
            selectedId={state.selectedId}
            onPreview={preview}
            onEndPreview={id => dispatch({ type: "endPreview", id })}
            onSelect={select}
          />
        </div>
      </div>
    </section>
  );
}
