import { useEffect, useMemo, useRef, useState } from "react";
import { motion as Motion } from "framer-motion";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { galleryItems } from "../../data/galleryData";
import { useIsMobile } from "../../hooks/useIsMobile";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { buildBoundedGalleryLayout } from "../../utils/galleryLayout";
import ContentHeader from "../shared/ContentHeader";

function MosaicNode({
  node,
  visibleCount,
  remainingCount,
  isSingleGallery,
  prefersReducedMotion,
  onSelectIndex,
}) {
  if (node.type === "leaf") {
    const { item, index } = node;
    const isOverflowTrigger = remainingCount > 0 && index === visibleCount - 1;

    return (
      <Motion.figure
        className="relative w-full h-full min-w-0 min-h-0 m-0 p-0 rounded-none overflow-hidden"
        initial={prefersReducedMotion ? {} : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.35,
          delay: prefersReducedMotion ? 0 : index * 0.05,
        }}
      >
        <button
          type="button"
          onClick={() => onSelectIndex(isOverflowTrigger ? visibleCount : index)}
          aria-label={
            isOverflowTrigger
              ? `View ${remainingCount} more gallery images`
              : `Open preview for ${item.title}`
          }
          className="group relative flex items-center justify-center w-full h-full m-0 p-0 border-0 rounded-none overflow-hidden cursor-pointer bg-[var(--color-sand)]/25 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-mocha)]"
        >
          <img
            src={item.image}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            className={`block w-full h-full ${
              isSingleGallery ? "object-contain" : "object-cover object-center"
            } rounded-none transition-transform duration-500 group-hover:scale-[1.03]`}
          />

          {isOverflowTrigger ? (
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-[var(--color-espresso)]/65 group-hover:bg-[var(--color-espresso)]/75 transition-colors duration-300 text-[var(--color-ivory)] px-3 text-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-bold font-['Space_Grotesk'] leading-none">
                +{remainingCount}
              </span>
              <span className="text-[11px] sm:text-xs font-medium tracking-wider uppercase text-[var(--color-sand)]">
                View all {visibleCount + remainingCount}
              </span>
            </span>
          ) : (
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 px-3 py-2.5 sm:px-4 sm:py-3 bg-gradient-to-t from-[var(--color-espresso)]/85 via-[var(--color-espresso)]/45 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 text-left flex flex-col gap-0.5">
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-sand)] truncate">
                {item.category}
              </span>
              <span className="text-xs sm:text-sm font-semibold font-['Space_Grotesk'] text-[var(--color-ivory)] truncate">
                {item.title}
              </span>
            </figcaption>
          )}
        </button>
      </Motion.figure>
    );
  }

  const isRow = node.type === "row";

  return (
    <div
      className={`flex ${isRow ? "flex-row" : "flex-col"} w-full h-full min-w-0 min-h-0 m-0 p-0 gap-0 rounded-none overflow-hidden`}
    >
      {node.children.map((child, idx) => (
        <div
          key={child.type === "leaf" ? child.item.id : `branch-${idx}-${child.type}`}
          style={{ flexGrow: node.weights[idx], flexShrink: 1, flexBasis: "0%" }}
          className={`min-w-0 min-h-0 m-0 p-0 rounded-none overflow-hidden ${
            isRow ? "h-full" : "w-full"
          }`}
        >
          <MosaicNode
            node={child}
            visibleCount={visibleCount}
            remainingCount={remainingCount}
            isSingleGallery={isSingleGallery}
            prefersReducedMotion={prefersReducedMotion}
            onSelectIndex={onSelectIndex}
          />
        </div>
      ))}
    </div>
  );
}

export function Gallery() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile(640);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const dialogRef = useRef(null);

  const { tree, visibleCount, remainingCount } = useMemo(
    () => buildBoundedGalleryLayout(galleryItems, isMobile),
    [isMobile]
  );

  const selectedItem =
    selectedIndex !== null ? galleryItems[selectedIndex] ?? null : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedItem && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedItem]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryItems.length
        );
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  if (!tree) {
    return null;
  }

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      setSelectedIndex(null);
    }
  };

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      closeLightbox();
    }
  };

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + galleryItems.length) % galleryItems.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % galleryItems.length
    );
  };

  const isSingleGallery = galleryItems.length === 1;

  return (
    <section
      aria-label="Visual Gallery"
      className="flex flex-col w-full max-w-6xl mx-auto px-4 md:px-10 py-14 md:py-20 gap-10 overflow-x-clip"
    >
      <ContentHeader
        eyebrow="Showcase"
        label="Visual"
        accent="Gallery"
        subtitle="Snapshots of interfaces and full-stack applications I have designed and built."
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Strictly bounded mosaic container — adapts arrangement to count without exceeding max height */}
      <div className="w-full h-[clamp(340px,58dvh,440px)] sm:h-[clamp(380px,62dvh,540px)] max-h-[540px] m-0 p-0 rounded-none overflow-hidden">
        <MosaicNode
          node={tree}
          visibleCount={visibleCount}
          remainingCount={remainingCount}
          isSingleGallery={isSingleGallery}
          prefersReducedMotion={prefersReducedMotion}
          onSelectIndex={setSelectedIndex}
        />
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby={selectedItem ? "gallery-dialog-title" : undefined}
        onClose={() => setSelectedIndex(null)}
        onClick={handleBackdropClick}
        className="gallery-lightbox m-auto p-0 w-[calc(100%-2rem)] max-w-4xl max-h-[90dvh] rounded-none bg-[var(--color-ivory)] text-[var(--color-espresso)] border border-[var(--color-sand)] shadow-2xl overflow-hidden"
      >
        {selectedItem && (
          <div className="flex flex-col max-h-[90dvh]">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--color-sand)]">
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-mocha)] truncate">
                  {selectedItem.category}
                  {galleryItems.length > 1
                    ? ` • ${selectedIndex + 1} / ${galleryItems.length}`
                    : ""}
                </span>
                <h3
                  id="gallery-dialog-title"
                  className="text-base sm:text-lg font-bold font-['Space_Grotesk'] text-[var(--color-espresso)] truncate"
                >
                  {selectedItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {galleryItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="p-2 rounded-none text-[var(--color-espresso)] hover:bg-[var(--color-sand)]/70 transition-colors cursor-pointer"
                    >
                      <ChevronLeftIcon className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="p-2 rounded-none text-[var(--color-espresso)] hover:bg-[var(--color-sand)]/70 transition-colors cursor-pointer"
                    >
                      <ChevronRightIcon className="w-5 h-5" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close image preview"
                  className="p-2 rounded-none text-[var(--color-espresso)] hover:bg-[var(--color-sand)]/70 transition-colors cursor-pointer"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-0 overflow-auto bg-[var(--color-sand)]/20 flex items-center justify-center">
              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                width={selectedItem.width}
                height={selectedItem.height}
                className="block max-w-full max-h-[75dvh] w-auto h-auto rounded-none object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
