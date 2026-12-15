import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/site-data";
import { useExplorerSelection } from "@/lib/useExplorerSelection";

const SHORT_NAMES = ["Computers", "Servers & storage", "Networking", "Printing", "CCTV", "Power protection", "Software", "Accessories", "Components"];

export default function CategoryGrid() {
  const { index, select, onKeyDown, buttons } = useExplorerSelection(PRODUCT_CATEGORIES.length);
  const category = PRODUCT_CATEGORIES[index];
  const rail = useRef(null);
  const touchStart = useRef(null);

  useEffect(() => {
    const button = buttons.current[index];
    const container = rail.current;
    if (!button || !container) return;
    const keepSelectionVisible = () => {
      if (button.offsetLeft >= container.scrollLeft && button.offsetLeft + button.offsetWidth <= container.scrollLeft + container.clientWidth) return;
      container.scrollTo({ left: button.offsetLeft - (container.clientWidth - button.offsetWidth) / 2, behavior: "instant" });
    };
    keepSelectionVisible();
    const observer = new ResizeObserver(keepSelectionVisible);
    observer.observe(container);
    return () => observer.disconnect();
  }, [index, buttons]);

  return (
    <section aria-labelledby="categories-title" className="product-entry hardware-discovery">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 id="categories-title" tabIndex={-1} className="h-section">Find your next piece<br className="hidden sm:block" /> of technology.</h2>
            <p>Equipment for the way you live and work.</p>
          </div>
          <Link to="/products" className="text-action">View all equipment <ArrowUpRight aria-hidden="true" size={18} /></Link>
        </div>

        <div ref={rail} role="tablist" aria-label="Equipment categories" className="hardware-tabs">
          {PRODUCT_CATEGORIES.map((item, itemIndex) => (
            <button key={item.id} type="button" role="tab" id={"hardware-tab-" + item.id}
              aria-label={item.name} aria-selected={index === itemIndex} aria-controls="hardware-panel" tabIndex={index === itemIndex ? 0 : -1}
              ref={element => { buttons.current[itemIndex] = element; }} onClick={() => select(itemIndex)} onKeyDown={event => onKeyDown(event, itemIndex)}>
              <img src={item.image} alt="" width="88" height="66" loading="lazy" />
              <span>{SHORT_NAMES[itemIndex]}</span>
            </button>
          ))}
        </div>
        <div className="hardware-showcase" id="hardware-panel" role="tabpanel" aria-labelledby={"hardware-tab-" + category.id} tabIndex={0}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchStart={event => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
          onTouchEnd={event => {
            if (!touchStart.current) return;
            const dx = event.changedTouches[0].clientX - touchStart.current.x;
            const dy = event.changedTouches[0].clientY - touchStart.current.y;
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) select(index + (dx < 0 ? 1 : -1));
            touchStart.current = null;
          }}>
          <div className="hardware-visual">
            <img key={category.id} src={category.image} alt={"Representative " + category.name.toLowerCase() + " equipment"} width="1024" height="1024" loading="lazy" className="selection-image" />
          </div>
          <div className="hardware-description">
            <h3>{category.name}</h3>
            <p>{category.summary}</p>
            <ul className="equipment-types">{category.types.map(type => <li key={type.id}>{type.name}</li>)}</ul>
            <Link to="/products/$categorySlug" params={{ categorySlug: category.slug }} className="v2-pill v2-primary hardware-category-action">
              Explore {SHORT_NAMES[index].toLowerCase()} <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>

        <div className="hardware-controls">
          <p className="selection-count" aria-live="polite">{index + 1} <span>/ {PRODUCT_CATEGORIES.length} categories</span></p>
          <p className="representative-note">Category imagery is representative. Availability confirmed on quotation.</p>
          <div className="explorer-arrows">
            <button type="button" aria-label="Previous equipment category" disabled={index === 0} onClick={() => select(index - 1)}><ArrowLeft size={18} aria-hidden="true" /></button>
            <button type="button" aria-label="Next equipment category" disabled={index === PRODUCT_CATEGORIES.length - 1} onClick={() => select(index + 1)}><ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
