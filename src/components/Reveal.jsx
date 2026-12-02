import { useEffect, useRef, useState } from "react";

/**
 * Fait apparaître son contenu en fondu quand il entre dans l'écran.
 * Le contenu reste visible sans JavaScript (et donc pour Google) :
 * il n'est masqué que si la classe `js` est présente sur <html>.
 */
export default function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}
