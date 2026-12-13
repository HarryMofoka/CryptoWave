import { LOCAL_DOTS_SVG } from "../../lib/localAssets";
import { GlassCircleIcon } from "../icons";
import styles from "./DotsGlassIcon.module.css";

export function DotsGlassIcon({ size = 41 }: { size?: number }) {
  return (
    <span className={styles.root} style={{ width: size, height: size }}>
      <GlassCircleIcon size={size} className={styles.backdrop} />
      <img src={LOCAL_DOTS_SVG} alt="" width={16} height={16} className={styles.dots} />
    </span>
  );
}
