import { ArrowLeft, ArrowRight } from "lucide-react";
import { useExplorerSelection } from "@/lib/useExplorerSelection";
import WorkplaceMap from "./WorkplaceMap";
import WorkplaceDetails from "./WorkplaceDetails";
import { workplaceCapabilities } from "./capabilities";
import "./workplace.css";

export default function ConnectedWorkplace() {
  const { index, select, onKeyDown, buttons } = useExplorerSelection(workplaceCapabilities.length);
  const capability = workplaceCapabilities[index];

  return (
    <section className="connected-workplace" aria-labelledby="workplace-title">
      <div className="shell">
        <header className="workplace-heading">
          <h2 id="workplace-title" tabIndex={-1}>Everything works<br className="hidden sm:block" /> better together.</h2>
          <p>Explore a workplace to see how the equipment, infrastructure and technical support fit together.</p>
        </header>

        <div className="workplace-explorer">
          <WorkplaceMap activeIndex={index} onSelect={select} />

          <div className="workplace-index">
            <div role="toolbar" aria-label="Workplace capabilities" className="workplace-desktop-index">
              {workplaceCapabilities.map((item, itemIndex) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={index === itemIndex}
                  aria-controls="workplace-details"
                  tabIndex={index === itemIndex ? 0 : -1}
                  ref={element => { buttons.current[itemIndex] = element; }}
                  onClick={() => select(itemIndex)}
                  onKeyDown={event => onKeyDown(event, itemIndex)}
                >
                  <span className="workplace-index-number" aria-hidden="true">{itemIndex + 1}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <div className="workplace-mobile-index">
              <label htmlFor="workplace-capability">Explore a capability</label>
              <div className="workplace-mobile-controls">
                <select id="workplace-capability" value={index} onChange={event => select(Number(event.target.value))} aria-controls="workplace-details">
                  {workplaceCapabilities.map((item, itemIndex) => <option key={item.id} value={itemIndex}>{itemIndex + 1}. {item.label}</option>)}
                </select>
                <button type="button" aria-label="Previous workplace capability" onClick={() => select((index - 1 + workplaceCapabilities.length) % workplaceCapabilities.length)}>
                  <ArrowLeft size={17} aria-hidden="true" />
                </button>
                <button type="button" aria-label="Next workplace capability" onClick={() => select((index + 1) % workplaceCapabilities.length)}>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <section id="workplace-details" className="workplace-details" aria-labelledby="workplace-capability-title">
            <WorkplaceDetails key={capability.id} capability={capability} />
          </section>
          <p className="sr-only" role="status">{capability.label} selected. {capability.title}</p>
        </div>
        <p className="workplace-scope">Equipment can be purchased separately. Installation, configuration and ongoing support are agreed for each job.</p>
      </div>
    </section>
  );
}
