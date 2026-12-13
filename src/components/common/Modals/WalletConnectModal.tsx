import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  connectWalletProvider,
  detectInjectedProvider,
  type WalletSession,
} from "../../../lib/web3Service";
import styles from "./WalletConnectModal.module.css";

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSession: WalletSession | null;
  onConnect: (session: WalletSession) => void;
  onDisconnect: () => void;
}

const WALLETS = [
  { id: "metamask", name: "MetaMask", badge: "EIP-1193", color: "#F6851B", icon: "🦊" },
  { id: "walletconnect", name: "WalletConnect", badge: "QR / Sandbox", color: "#3B99FC", icon: "🌐" },
  { id: "phantom", name: "Phantom", badge: "Solana / EVM", color: "#AB9FF2", icon: "👻" },
  { id: "coinbase", name: "Coinbase Wallet", badge: "EIP-1193", color: "#0052FF", icon: "🛡️" },
];

export function WalletConnectModal({
  isOpen,
  onClose,
  currentSession,
  onConnect,
  onDisconnect,
}: WalletConnectModalProps) {
  const [connecting, setConnecting] = useState<string | null>(null);
  const hasInjected = isOpen ? detectInjectedProvider() !== null : false;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleConnect = async (walletName: string) => {
    setConnecting(walletName);
    try {
      const session = await connectWalletProvider(walletName);
      onConnect(session);
      onClose();
    } finally {
      setConnecting(null);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="wallet-modal-title"
        >
          <motion.div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.header}>
              <h3 id="wallet-modal-title" className={styles.title}>
                Connect Web3 Wallet
              </h3>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={onClose}
                aria-label="Close wallet dialog"
              >
                ✕
              </button>
            </div>

            <p className={styles.subtitle}>
              {hasInjected
                ? "Injected EIP-1193 wallet detected. Connect live or explore in sandbox mode."
                : "No browser wallet extension detected — selecting a provider launches an offline persisted sandbox wallet."}
            </p>

            {currentSession && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  marginBottom: "14px",
                  borderRadius: "12px",
                  background: "rgba(38, 161, 123, 0.14)",
                  border: "1px solid rgba(38, 161, 123, 0.35)",
                  fontSize: "0.85rem",
                }}
              >
                <div>
                  <strong>{currentSession.providerName}</strong>
                  <div style={{ opacity: 0.8 }}>
                    {currentSession.shortAddress} · {currentSession.networkName}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onDisconnect();
                    onClose();
                  }}
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "8px",
                    padding: "6px 10px",
                    cursor: "pointer",
                  }}
                >
                  Disconnect
                </button>
              </div>
            )}

            <div className={styles.list}>
              {WALLETS.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  className={styles.walletBtn}
                  onClick={() => handleConnect(w.name)}
                  disabled={connecting !== null}
                >
                  <span className={styles.walletIcon} style={{ backgroundColor: `${w.color}20` }}>
                    {w.icon}
                  </span>
                  <div className={styles.walletInfo}>
                    <span className={styles.walletName}>{w.name}</span>
                    <span className={styles.walletTag}>
                      {connecting === w.name ? "Connecting..." : w.badge}
                    </span>
                  </div>
                  <span className={styles.arrow}>→</span>
                </button>
              ))}
            </div>

            <div className={styles.footer}>
              <span className={styles.secureBadge}>🔒 Non-custodial · Client-side only</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
