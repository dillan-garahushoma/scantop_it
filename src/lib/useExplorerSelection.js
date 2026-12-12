import { useRef, useState } from "react";

// Shared roving focus for the manually explored homepage indexes.
export function useExplorerSelection(count, orientation = "horizontal") {
  const [index, setIndex] = useState(0);
  const buttons = useRef([]);

  const select = (next, focus = false) => {
    const value = Math.max(0, Math.min(count - 1, next));
    setIndex(value);
    if (focus) buttons.current[value]?.focus({ preventScroll: true });
  };

  const onKeyDown = (event, current) => {
    const previous = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
    const next = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
    let target;
    if (event.key === previous) target = (current - 1 + count) % count;
    if (event.key === next) target = (current + 1) % count;
    if (event.key === "Home") target = 0;
    if (event.key === "End") target = count - 1;
    if (target === undefined) return;
    event.preventDefault();
    select(target, true);
  };

  return { index, select, onKeyDown, buttons };
}
