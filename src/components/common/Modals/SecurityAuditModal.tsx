import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  runDynamicSecurityAudit,
  type SecurityAuditReport,
  type WalletSession,
} from "../../../lib/web3Service";
import styles from "./SecurityAuditModal.module.css";

interface SecurityAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  walletSession: WalletSession | null;
}

export function SecurityAuditModal({
  isOpen,
  onClose,
  walletSession,
}: SecurityAuditModalProps) {
  const [report, setReport] = useState<SecurityAuditReport | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    const timer = window.setTimeout(() => {
      setReport(runDynamicSecurityAudit(walletSession));
    }, 450);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, walletSession]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="audit-modal-title"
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
              <h3 id="audit-modal-title" className={styles.title}>
                Runtime Security Audit
              </h3>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={onClose}
                aria-label="Close security audit dialog"
              >
                ✕
              </button>
            </div>

            {!report ? (
              <div className={styles.scanningBox}>
                <div className={styles.spinner} />
                <p className={styles.scanText}>Inspecting browser context &amp; wallet posture...</p>
                <span className={styles.scanSub}>
                  Checking TLS transport, EIP-1193 signer binding, and slippage guards
                </span>
              </div>
            ) : (
              <div className={styles.results}>
                <div className={styles.scoreBadge}>
                  <span className={styles.scoreNumber}>{report.score}/100</span>
                  <span className={styles.scoreLabel}>
                    Security Posture Grade {report.grade}
                  </span>
                </div>

                <div className={styles.checkList}>
                  {report.checks.map((check) => (
                    <div key={check.id} className={styles.checkItem}>
                      <span className={styles.checkIcon}>{check.passed ? "✅" : "⚠️"}</span>
                      <div>
                        <div>{check.label}</div>
                        <div style={{ fontSize: "0.78rem", opacity: 0.72 }}>{check.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className={styles.rescanBtn}
                  onClick={() => setReport(runDynamicSecurityAudit(walletSession))}
                >
                  Re-run Runtime Check
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
