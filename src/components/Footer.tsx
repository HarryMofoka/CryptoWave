import { useState } from "react";
import { motion } from "framer-motion";
import { LogoMark } from "./icons";
import { subscribeNewsletterEmail } from "../lib/web3Service";
import styles from "./Footer.module.css";

interface FooterProps {
  onShowToast?: (msg: string, type?: "success" | "info") => void;
  onOpenWalletModal?: () => void;
  onOpenAuditModal?: () => void;
}

export function Footer({ onShowToast, onOpenWalletModal, onOpenAuditModal }: FooterProps) {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = subscribeNewsletterEmail(email);
    setStatusMessage(result.message);
    onShowToast?.(result.message, result.ok ? "success" : "info");
    if (result.ok) {
      setEmail("");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className={styles.root}>
      <div className={styles.glow} />

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <a href="#top" className={styles.brandLogo}>
              <LogoMark size={38} />
              <span className={styles.brandTitle}>CryptoWave</span>
            </a>
            <p className={styles.brandDesc}>
              Non-custodial Web3 wallet prototype &amp; interactive sandbox for multi-chain swaps,
              dApp discovery, and runtime security checks.
            </p>
          </div>

          {/* Platform Directory */}
          <div>
            <h4 className={styles.colHeading}>Platform</h4>
            <ul className={styles.linkList}>
              <li><a href="#top" className={styles.linkItem}>Home Overview</a></li>
              <li><a href="#digital-assets" className={styles.linkItem}>Digital Assets</a></li>
              <li>
                <a
                  href="#create-wallet"
                  className={styles.linkItem}
                  onClick={(e) => {
                    if (onOpenWalletModal) {
                      e.preventDefault();
                      onOpenWalletModal();
                    }
                  }}
                >
                  Create Wallet
                </a>
              </li>
              <li><a href="#fiat-exchange" className={styles.linkItem}>Cross-Chain Swap</a></li>
              <li>
                <a
                  href="#security"
                  className={styles.linkItem}
                  onClick={(e) => {
                    if (onOpenAuditModal) {
                      e.preventDefault();
                      onOpenAuditModal();
                    }
                  }}
                >
                  Runtime Security Audit
                </a>
              </li>
            </ul>
          </div>

          {/* Developers & Governance */}
          <div>
            <h4 className={styles.colHeading}>Resources</h4>
            <ul className={styles.linkList}>
              <li>
                <a
                  href="https://github.com/HarryMofoka/CryptoWave"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.linkItem}
                >
                  GitHub Repository
                </a>
              </li>
              <li><a href="/about" className={styles.linkItem}>About CryptoWave</a></li>
              <li><a href="#security" className={styles.linkItem}>Security Architecture</a></li>
              <li><a href="#top" className={styles.linkItem}>Protocol Overview</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className={styles.colHeading}>Stay Informed</h4>
            <p className={styles.newsletterDesc}>
              Subscribe to Web3 protocol updates (stored locally in sandbox mode).
            </p>

            <form onSubmit={handleSubmit} className={styles.subscribeForm} noValidate>
              <div className={styles.inputGroup}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  aria-label="Email address for newsletter"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.emailInput}
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className={styles.subscribeBtn}
                >
                  Join
                </motion.button>
              </div>
              {statusMessage && (
                <span className={styles.subscribedNotice} role="status">
                  {statusMessage}
                </span>
              )}
            </form>
          </div>
        </div>

        <div className={styles.divider} />

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <div>
            &copy; {year} CryptoWave. Non-Custodial Web3 Prototype. All rights reserved.
          </div>

          <div className={styles.legalLinks}>
            <a href="/about#privacy" className={styles.legalLink}>Privacy Policy</a>
            <a href="/about#terms" className={styles.legalLink}>Terms of Service</a>
            <a href="#security" className={styles.legalLink}>Security Disclosure</a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className={styles.scrollTopBtn}
            >
              ↑
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
