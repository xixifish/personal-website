"use client";

import { type PointerEvent, useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import styles from "./WireframeStrip.module.css";

type WireframeItem = {
  title: string;
  image: StaticImageData;
  alt: string;
  note: string;
};

type WireframeStripProps = {
  items: WireframeItem[];
  label: string; // names the scroll area for screen readers
};

// Wireframes side by side on a green card, each with a title and a note.
// Wider than the card, so it scrolls sideways and the last one peeks in.
export function WireframeStrip({ items, label }: WireframeStripProps) {
  const stripRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  // Where a thumb drag started. null = not dragging.
  const dragRef = useRef<{ startX: number; startScroll: number } | null>(null);

  useEffect(() => {
    const strip = stripRef.current;
    const thumb = thumbRef.current;
    if (!strip || !thumb) return;

    const update = () => {
      const { scrollLeft, scrollWidth, clientWidth } = strip;

      // How much of the strip is visible, as a share of the track
      thumb.style.setProperty(
        "--thumb-width",
        `${(clientWidth / scrollWidth) * 100}%`,
      );

      // How far it's scrolled: 0 at the start, 1 at the end
      const maxScroll = scrollWidth - clientWidth;
      const progress = maxScroll > 0 ? scrollLeft / maxScroll : 0;
      thumb.style.setProperty("--progress", String(progress));
    };

    update(); // set the thumb right away, before any scroll

    strip.addEventListener("scroll", update, { passive: true });

    // Runs when the strip changes size: window resize, images loading
    const observer = new ResizeObserver(update);
    observer.observe(strip);

    return () => {
      strip.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const strip = stripRef.current;
    const thumb = thumbRef.current;
    if (!strip || !thumb) return;

    // Pressed the thumb: start dragging
    if (e.target === thumb) {
      dragRef.current = { startX: e.clientX, startScroll: strip.scrollLeft };
      e.currentTarget.setPointerCapture(e.pointerId); // keep the drag if the pointer leaves the bar
      return;
    }

    // Pressed the track: scroll so the thumb's centre lands under the pointer
    const track = e.currentTarget.getBoundingClientRect();
    const thumbWidth = thumb.offsetWidth;
    const maxScroll = strip.scrollWidth - strip.clientWidth;
    const x = e.clientX - track.left - thumbWidth / 2;
    strip.scrollTo({
      left: (x / (track.width - thumbWidth)) * maxScroll,
      behavior: "smooth",
    });
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const strip = stripRef.current;
    const thumb = thumbRef.current;
    if (!drag || !strip || !thumb) return;

    // Moving the thumb 1px scrolls the strip by this many px
    const maxScroll = strip.scrollWidth - strip.clientWidth;
    const ratio = maxScroll / (e.currentTarget.clientWidth - thumb.offsetWidth);

    strip.scrollLeft = drag.startScroll + (e.clientX - drag.startX) * ratio;
    // No need to move the thumb: the scroll event runs update()
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div className={styles.card}>
      {/* tabIndex lets keyboard users focus the strip and scroll it with arrow keys */}
      <div
        className={styles.strip}
        tabIndex={0}
        role="region"
        aria-label={label}
        ref={stripRef}
      >
        {items.map((item) => (
          <div key={item.title} className={styles.item}>
            <p className={styles.title}>{item.title}</p>
            <Image
              src={item.image}
              alt={item.alt}
              className={styles.screen}
              sizes="(max-width: 700px) 160px, 203px"
            />
            <p className={styles.note}>{item.note}</p>
          </div>
        ))}
      </div>
      <div
        className={styles.track}
        aria-hidden="true"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className={styles.thumb} ref={thumbRef} />
      </div>
    </div>
  );
}
