import Image, { type StaticImageData } from "next/image";
import styles from "./FlowPreview.module.css";

type FlowPreviewProps = {
  image: StaticImageData;
  alt: string;
  href: string; // the full-size image, opens in a new tab
};

// A tall diagram on a white sheet inside the green card, cut off at the bottom.
// The button in the corner opens the whole image in a new tab.
export function FlowPreview({ image, alt, href }: FlowPreviewProps) {
  return (
    <div className={styles.card}>
      <div className={styles.sheet}>
        <Image src={image} alt={alt} sizes="(max-width: 700px) 100vw, 590px" />
        <a
          href={href}
          target="_blank"
          rel="noopener"
          className={styles.expand}
          aria-label="Open the full user flow in a new tab"
        >
          {/* Four arrows pointing out to the corners */}
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
            fill="none"
            aria-hidden="true"
          >
            <path d="M18.75 18.75L26.25 26.25" />
            <path d="M18.75 11.25L26.25 3.75" />
            <path d="M26.25 20V26.25H20" />
            <path d="M26.25 10V3.75H20" />
            <path d="M3.75 20V26.25H10" />
            <path d="M3.75 26.25L11.25 18.75" />
            <path d="M3.75 10V3.75H10" />
            <path d="M11.25 11.25L3.75 3.75" />
          </svg>
        </a>
      </div>
    </div>
  );
}
