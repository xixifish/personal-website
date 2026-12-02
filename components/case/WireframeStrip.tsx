"use client";

import { useEffect, useRef } from "react";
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
              sizes="203px"
            />
            <p className={styles.note}>{item.note}</p>
          </div>
        ))}
      </div>
      <div className={styles.track} aria-hidden="true">
        <div className={styles.thumb} ref={thumbRef} />
      </div>
    </div>
  );
}
