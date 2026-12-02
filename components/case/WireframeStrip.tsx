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
  return (
    <div className={styles.card}>
      {/* tabIndex lets keyboard users focus the strip and scroll it with arrow keys */}
      <div className={styles.strip} tabIndex={0} role="region" aria-label={label}>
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
    </div>
  );
}
