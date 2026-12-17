import { useEffect, useRef, useState } from "react";

export function linearScale(value, min, max, range) {
  if (max === min) return 0;
  return ((value - min) / (max - min)) * range;
}

export function log10Scale(value, min, max, range) {
  if (value <= 0 || min <= 0 || max <= min) return 0;
  return ((Math.log10(value) - Math.log10(min)) / (Math.log10(max) - Math.log10(min))) * range;
}

export function formatValue(value, unit = "") {
  return `${Number.isInteger(value) ? value.toLocaleString("en-US") : value.toLocaleString("en-US", { maximumFractionDigits: 3 })}${unit}`;
}

export function useChartWidth(defaultWidth = 680) {
  const ref = useRef(null);
  const [width, setWidth] = useState(defaultWidth);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const updateWidth = () => {
      const nextWidth = Math.round(node.getBoundingClientRect().width);
      if (nextWidth > 0) setWidth((current) => current === nextWidth ? current : nextWidth);
    };
    updateWidth();
    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(updateWidth);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, width];
}
