import {
  BitcoinIcon,
  PolygonMarkIcon,
  RippleXIcon,
  SettingsIcon,
  WalletConnectIcon,
} from "../icons";
import styles from "./MiniTokenBar.module.css";

interface MiniTokenBarProps {
  onOpenSwap?: () => void;
  onOpenWallet?: () => void;
}

export function MiniTokenBar({ onOpenSwap, onOpenWallet }: MiniTokenBarProps = {}) {
  return (
    <div className={styles.root}>
      <div className={styles.tokens}>
        <button
          type="button"
          className={`${styles.token} ${styles.tokenBlue}`}
          aria-label="WalletConnect status"
          onClick={onOpenWallet}
          style={{ border: "none", cursor: "pointer" }}
        >
          <WalletConnectIcon size={24} />
        </button>
        <button
          type="button"
          className={`${styles.token} ${styles.tokenGold}`}
          aria-label="Swap Bitcoin"
          onClick={onOpenSwap}
          style={{ border: "none", cursor: "pointer" }}
        >
          <BitcoinIcon size={24} />
        </button>
        <button
          type="button"
          className={`${styles.token} ${styles.tokenTeal}`}
          aria-label="Swap Polygon"
          onClick={onOpenSwap}
          style={{ border: "none", cursor: "pointer" }}
        >
          <PolygonMarkIcon size={24} />
        </button>
        <button
          type="button"
          className={`${styles.token} ${styles.tokenIndigo}`}
          aria-label="Swap Ripple"
          onClick={onOpenSwap}
          style={{ border: "none", cursor: "pointer" }}
        >
          <RippleXIcon size={24} />
        </button>
      </div>

      <button
        type="button"
        className={styles.settings}
        aria-label="Wallet settings"
        onClick={onOpenWallet}
      >
        <SettingsIcon size={16} />
      </button>
    </div>
  );
}
