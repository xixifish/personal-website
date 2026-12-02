import type { ReactNode } from "react";
import styles from "./PhotoRow.module.css";

// Puts images side by side in equal columns. Stacks them on phones.
export function PhotoRow({ children }: { children: ReactNode }) {
  return <div className={styles.row}>{children}</div>;
}
