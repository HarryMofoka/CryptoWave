import { motion } from "framer-motion";
import { CursorIcon } from "../icons";
import { SIGNATURE_EASE } from "../common/motionConfig";
import { makeTokenBadgeSvg } from "../../lib/localAssets";
import styles from "./SwapCard.module.css";

type IconSize = "sm" | "md" | "lg";

interface SwapIcon {
  id: string;
  src: string;
  alt: string;
  size: IconSize;
}

const topRow: SwapIcon[] = [
  { id: "m", src: makeTokenBadgeSvg("M", "#2b3248"), alt: "Maker", size: "sm" },
  { id: "tx", src: makeTokenBadgeSvg("TX", "#4d86f7"), alt: "Toxtic", size: "md" },
  { id: "btc", src: makeTokenBadgeSvg("₿", "#f7931a"), alt: "Bitcoin", size: "lg" },
  { id: "d", src: makeTokenBadgeSvg("D", "#6f42c1"), alt: "Dai", size: "md" },
  { id: "a", src: makeTokenBadgeSvg("A", "#b6509e"), alt: "Aave", size: "sm" },
];

const bottomRow: SwapIcon[] = [
  { id: "op", src: makeTokenBadgeSvg("OP", "#ff0420"), alt: "Optimism", size: "md" },
  { id: "usdt", src: makeTokenBadgeSvg("₮", "#26a17b"), alt: "Tether", size: "md" },
  { id: "eth", src: makeTokenBadgeSvg("Ξ", "#627eea"), alt: "Ethereum", size: "md" },
  { id: "xrp", src: makeTokenBadgeSvg("X", "#23292f"), alt: "Ripple", size: "md" },
];

interface SwapCardProps {
  onOpenSwap?: () => void;
}

export function SwapCard({ onOpenSwap }: SwapCardProps) {
  return (
    <motion.div
      className={styles.root}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: SIGNATURE_EASE, delay: 0.2 }}
      onClick={onOpenSwap}
      style={{ cursor: "pointer" }}
    >
      <div className={styles.header}>
        <h3 className={styles.heading}>Buy, sell, and Swap</h3>
        <button
          type="button"
          className={styles.cursorBtn}
          aria-label="Launch Swap"
          onClick={(e) => {
            e.stopPropagation();
            if (onOpenSwap) onOpenSwap();
          }}
        >
          <CursorIcon size={16} />
        </button>
      </div>

      <div className={styles.iconGrid}>
        <div className={styles.iconRow}>
          {topRow.map((icon, index) => (
            <motion.span
              key={icon.src}
              className={`${styles.iconWrap} ${styles[`iconWrap${icon.size === "sm" ? "Sm" : icon.size === "lg" ? "Lg" : "Md"}`]}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.25, rotate: 12 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: SIGNATURE_EASE, delay: 0.9 + index * 0.08 }}
            >
              <img src={icon.src} alt={icon.alt} loading="lazy" decoding="async" />
            </motion.span>
          ))}
        </div>

        <div className={`${styles.iconRow} ${styles.iconRowBottom}`}>
          {bottomRow.map((icon, index) => {
            const isOuter = index === 0 || index === bottomRow.length - 1;
            return (
              <motion.span
                key={icon.src}
                className={`${styles.iconWrap} ${isOuter ? styles.iconWrapBottomOuter : styles.iconWrapBottomMid}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.25, rotate: -12 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: SIGNATURE_EASE, delay: 1.3 + index * 0.08 }}
              >
                <img src={icon.src} alt={icon.alt} loading="lazy" decoding="async" />
              </motion.span>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}