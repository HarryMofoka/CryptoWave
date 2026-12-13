import { motion } from "framer-motion";
import { SwapArrowsIcon } from "../icons";
import styles from "./WalletCardHeader.module.css";

interface WalletCardHeaderProps {
  delay?: number;
  address?: string;
  onOpenWallet?: () => void;
  onOpenSwap?: () => void;
}

const AVATAR_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4d86f7"/><stop offset="100%" stop-color="#ec6237"/></linearGradient></defs><circle cx="32" cy="32" r="32" fill="url(#g)"/><circle cx="32" cy="25" r="11" fill="#0b0d14" opacity="0.85"/><path d="M14 54c3-11 11-16 18-16s15 5 18 16" fill="#0b0d14" opacity="0.85"/></svg>',
  );

export function WalletCardHeader({
  delay = 0,
  address,
  onOpenWallet,
  onOpenSwap,
}: WalletCardHeaderProps) {
  return (
    <motion.div
      className={styles.root}
      initial={{ opacity: 0, y: -6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
    >
      <img
        className={styles.avatar}
        src={AVATAR_SVG}
        width={44}
        height={44}
        alt="Connected account avatar"
        loading="eager"
        decoding="async"
      />

      <a
        href="#fiat-exchange"
        className={styles.link}
        onClick={(e) => {
          if (onOpenSwap) {
            e.preventDefault();
            onOpenSwap();
          }
        }}
      >
        <span className={styles.linkIndex}>[04]</span>
        Fiat-Exchange
      </a>

      <button
        type="button"
        onClick={onOpenWallet}
        className={styles.addressPill}
        aria-label="Open wallet connection modal"
        style={{ cursor: "pointer" }}
      >
        <SwapArrowsIcon size={13} />
        <span>{address ?? "Connect Wallet"}</span>
      </button>
    </motion.div>
  );
}
