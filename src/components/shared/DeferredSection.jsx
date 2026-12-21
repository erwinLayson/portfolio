import { createElement, Suspense, useEffect, useRef, useState } from "react";

export function DeferredSection({
  component: Component,
  fallbackClassName = "",
  className = "",
}) {
  const sectionRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={sectionRef} className={className}>
      {shouldLoad ? (
        <Suspense fallback={<div className={fallbackClassName} aria-hidden="true" />}>
          {createElement(Component)}
        </Suspense>
      ) : (
        <div className={fallbackClassName} aria-hidden="true" />
      )}
    </div>
  );
}
