import {
  BitcoinMarkIcon,
  EthereumMarkIcon,
  SettingsGearIcon,
  TetherMarkIcon,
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
          <BitcoinMarkIcon size={24} />
        </button>
        <button
          type="button"
          className={`${styles.token} ${styles.tokenTeal}`}
          aria-label="Swap Tether"
          onClick={onOpenSwap}
          style={{ border: "none", cursor: "pointer" }}
        >
          <TetherMarkIcon size={24} />
        </button>
        <button
          type="button"
          className={`${styles.token} ${styles.tokenIndigo}`}
          aria-label="Swap Ethereum"
          onClick={onOpenSwap}
          style={{ border: "none", cursor: "pointer" }}
        >
          <EthereumMarkIcon size={24} />
        </button>
      </div>

      <button
        type="button"
        className={styles.settings}
        aria-label="Wallet settings"
        onClick={onOpenWallet}
      >
        <SettingsGearIcon size={16} />
      </button>
    </div>
  );
}
