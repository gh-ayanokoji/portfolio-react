import { useEffect, useRef, useState } from "react";

/**
 * Fades a block in when it scrolls into view, matching the original
 * [data-reveal] / .is-visible behaviour. `delay` maps to --reveal-delay.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  delay,
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setVisible(true);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const classes = [className, visible ? "is-visible" : ""].filter(Boolean).join(" ");
  const revealStyle = delay ? { ...style, "--reveal-delay": `${delay}ms` } : style;

  return (
    <Tag ref={ref} className={classes} data-reveal style={revealStyle} {...rest}>
      {children}
    </Tag>
  );
}
