import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./DAppBrowserModal.module.css";

interface DAppBrowserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunch: (dappName: string) => void;
}

const DAPPS = [
  {
    name: "Uniswap",
    category: "DEX",
    tvl: "$4.8B",
    icon: "🦄",
    color: "#FF007A",
    url: "https://app.uniswap.org",
  },
  {
    name: "Aave",
    category: "Lending",
    tvl: "$11.2B",
    icon: "👻",
    color: "#B6509E",
    url: "https://app.aave.com",
  },
  {
    name: "OpenSea",
    category: "NFT",
    tvl: "$2.4B",
    icon: "⛵",
    color: "#2081E2",
    url: "https://opensea.io",
  },
  {
    name: "Lido",
    category: "Staking",
    tvl: "$28.5B",
    icon: "💧",
    color: "#00A3FF",
    url: "https://stake.lido.fi",
  },
  {
    name: "PancakeSwap",
    category: "DEX",
    tvl: "$1.9B",
    icon: "🥞",
    color: "#D1884F",
    url: "https://pancakeswap.finance",
  },
  {
    name: "Raydium",
    category: "Solana",
    tvl: "$950M",
    icon: "⚡",
    color: "#14F195",
    url: "https://raydium.io",
  },
];

export function DAppBrowserModal({ isOpen, onClose, onLaunch }: DAppBrowserModalProps) {
  const [search, setSearch] = useState("");
  const filtered = DAPPS.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.category.toLowerCase().includes(search.toLowerCase()),
  );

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

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dapp-modal-title"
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
              <h3 id="dapp-modal-title" className={styles.title}>
                Explore Web3 dApps
              </h3>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={onClose}
                aria-label="Close dApp browser dialog"
              >
                ✕
              </button>
            </div>

            <div className={styles.searchBox}>
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search protocols (e.g. Uniswap, Aave, DEX)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search dApps"
              />
            </div>

            <div className={styles.grid}>
              {filtered.map((dapp) => (
                <a
                  key={dapp.name}
                  href={dapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.dappCard}
                  style={{ textDecoration: "none", color: "inherit" }}
                  onClick={() => {
                    onLaunch(dapp.name);
                    onClose();
                  }}
                >
                  <div className={styles.iconWrap} style={{ backgroundColor: `${dapp.color}20` }}>
                    <span className={styles.icon}>{dapp.icon}</span>
                  </div>
                  <div className={styles.dappMeta}>
                    <span className={styles.dappName}>{dapp.name}</span>
                    <span className={styles.dappCategory}>
                      {dapp.category} · {dapp.tvl}
                    </span>
                  </div>
                  <span className={styles.launchTag}>Open ↗</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
