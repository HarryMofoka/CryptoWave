import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TOKENS,
  calculateSwapQuote,
  formatUsd,
  type PortfolioState,
  type SwapQuote,
  type TokenSymbol,
} from "../../../lib/web3Service";
import styles from "./SwapModal.module.css";

interface SwapModalProps {
  isOpen: boolean;
  onClose: () => void;
  portfolio: PortfolioState;
  onExecuteSwap: (quote: SwapQuote) => void;
  onExecuteFiat: (side: "buy" | "sell", token: TokenSymbol, usdAmount: number) => void;
}

type ModalMode = "swap" | "buy" | "sell";

export function SwapModal({
  isOpen,
  onClose,
  portfolio,
  onExecuteSwap,
  onExecuteFiat,
}: SwapModalProps) {
  const [mode, setMode] = useState<ModalMode>("swap");
  const [fromToken, setFromToken] = useState<TokenSymbol>("ETH");
  const [toToken, setToToken] = useState<TokenSymbol>("USDC");
  const [amount, setAmount] = useState("0.25");
  const [fiatToken, setFiatToken] = useState<TokenSymbol>("BTC");
  const [fiatUsd, setFiatUsd] = useState("250");
  const [slippageBps, setSlippageBps] = useState(50);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const numericAmount = parseFloat(amount);
  const availableFrom = portfolio.balances[fromToken] ?? 0;
  const quote = calculateSwapQuote(
    fromToken,
    toToken,
    Number.isFinite(numericAmount) ? numericAmount : 0,
    availableFrom,
    slippageBps,
  );

  const numericFiatUsd = parseFloat(fiatUsd);
  const fiatTokenObj = TOKENS.find((t) => t.symbol === fiatToken) ?? TOKENS[0];
  const fiatTokenPreview =
    Number.isFinite(numericFiatUsd) && numericFiatUsd > 0
      ? numericFiatUsd / fiatTokenObj.priceUsd
      : 0;
  const fiatError =
    mode === "swap"
      ? undefined
      : !Number.isFinite(numericFiatUsd) || numericFiatUsd < 10
        ? "Minimum fiat order is $10 USD."
        : mode === "buy" && numericFiatUsd > portfolio.fiatUsdBalance
          ? `Insufficient USD balance (${formatUsd(portfolio.fiatUsdBalance)} available).`
          : mode === "sell" && fiatTokenPreview > (portfolio.balances[fiatToken] ?? 0)
            ? `Insufficient ${fiatToken} balance for this sale.`
            : undefined;

  const handleFlip = () => {
    setFromToken(toToken);
    setToToken(fromToken);
  };

  const handleSwapSubmit = () => {
    if (!quote.valid) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onExecuteSwap(quote);
      onClose();
    }, 350);
  };

  const handleFiatSubmit = () => {
    if (fiatError || mode === "swap") return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onExecuteFiat(mode, fiatToken, numericFiatUsd);
      onClose();
    }, 350);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="swap-modal-title"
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
              <h3 id="swap-modal-title" className={styles.title}>
                {mode === "swap" ? "Instant Swap" : mode === "buy" ? "Buy with USD" : "Sell for USD"}
              </h3>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={onClose}
                aria-label="Close swap dialog"
              >
                ✕
              </button>
            </div>

            <div
              role="tablist"
              aria-label="Trade mode"
              style={{ display: "flex", gap: "8px", marginBottom: "14px" }}
            >
              {(["swap", "buy", "sell"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={mode === tab}
                  onClick={() => setMode(tab)}
                  style={{
                    flex: 1,
                    padding: "8px 10px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255,255,255,0.14)",
                    background: mode === tab ? "rgba(77, 134, 247, 0.28)" : "rgba(255,255,255,0.04)",
                    color: "#fff",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    textTransform: "capitalize",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {mode === "swap" ? (
              <>
                <div className={styles.swapBox}>
                  <div className={styles.boxTop}>
                    <span className={styles.label}>You Pay</span>
                    <span className={styles.balance}>
                      Balance: {availableFrom.toFixed(4)} {fromToken}
                    </span>
                  </div>
                  <div className={styles.inputRow}>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      className={styles.input}
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.0"
                      aria-label="Amount to pay"
                    />
                    <select
                      className={styles.select}
                      value={fromToken}
                      onChange={(e) => setFromToken(e.target.value as TokenSymbol)}
                      aria-label="Pay token"
                    >
                      {TOKENS.map((t) => (
                        <option key={t.symbol} value={t.symbol}>
                          {t.icon} {t.symbol}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.flipWrapper}>
                  <button
                    type="button"
                    className={styles.flipBtn}
                    onClick={handleFlip}
                    aria-label="Flip swap direction"
                  >
                    ⇅
                  </button>
                </div>

                <div className={styles.swapBox}>
                  <div className={styles.boxTop}>
                    <span className={styles.label}>You Receive (Est.)</span>
                    <span className={styles.balance}>
                      Balance: {(portfolio.balances[toToken] ?? 0).toFixed(4)} {toToken}
                    </span>
                  </div>
                  <div className={styles.inputRow}>
                    <input
                      type="text"
                      className={styles.input}
                      value={quote.valid ? quote.estimatedOutput.toFixed(5) : "0.00000"}
                      readOnly
                      aria-label="Estimated output amount"
                    />
                    <select
                      className={styles.select}
                      value={toToken}
                      onChange={(e) => setToToken(e.target.value as TokenSymbol)}
                      aria-label="Receive token"
                    >
                      {TOKENS.map((t) => (
                        <option key={t.symbol} value={t.symbol}>
                          {t.icon} {t.symbol}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.rateInfo}>
                  <span>
                    1 {fromToken} = {quote.exchangeRate.toFixed(4)} {toToken}
                  </span>
                  <span>
                    Fee 0.30% ({formatUsd(quote.feeAmountUsd)}) · Min{" "}
                    {quote.valid ? quote.minReceived.toFixed(4) : "0"} {toToken}
                  </span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.8rem", marginBottom: "10px", opacity: 0.85 }}>
                  <span>Max slippage tolerance</span>
                  <div style={{ display: "flex", gap: "6px" }}>
                    {[50, 100].map((bps) => (
                      <button
                        key={bps}
                        type="button"
                        onClick={() => setSlippageBps(bps)}
                        style={{
                          padding: "3px 8px",
                          borderRadius: "6px",
                          border: "1px solid rgba(255,255,255,0.2)",
                          background: slippageBps === bps ? "#4d86f7" : "transparent",
                          color: "#fff",
                          cursor: "pointer",
                        }}
                      >
                        {(bps / 100).toFixed(2)}%
                      </button>
                    ))}
                  </div>
                </div>

                {!quote.valid && quote.error && (
                  <p role="alert" style={{ color: "#ff7b7b", fontSize: "0.82rem", margin: "0 0 10px" }}>
                    {quote.error}
                  </p>
                )}

                <button
                  type="button"
                  className={styles.swapBtn}
                  onClick={handleSwapSubmit}
                  disabled={isSubmitting || !quote.valid}
                >
                  {isSubmitting ? "Executing Swap..." : `Swap ${fromToken} for ${toToken}`}
                </button>
              </>
            ) : (
              <>
                <div className={styles.swapBox}>
                  <div className={styles.boxTop}>
                    <span className={styles.label}>
                      {mode === "buy" ? "USD Amount to Spend" : "USD Value to Receive"}
                    </span>
                    <span className={styles.balance}>
                      USD Wallet: {formatUsd(portfolio.fiatUsdBalance)}
                    </span>
                  </div>
                  <div className={styles.inputRow}>
                    <input
                      type="number"
                      min="10"
                      step="10"
                      className={styles.input}
                      value={fiatUsd}
                      onChange={(e) => setFiatUsd(e.target.value)}
                      placeholder="250"
                      aria-label="Fiat USD amount"
                    />
                    <select
                      className={styles.select}
                      value={fiatToken}
                      onChange={(e) => setFiatToken(e.target.value as TokenSymbol)}
                      aria-label="Asset for fiat trade"
                    >
                      {TOKENS.map((t) => (
                        <option key={t.symbol} value={t.symbol}>
                          {t.icon} {t.symbol}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.rateInfo}>
                  <span>
                    {mode === "buy" ? "You receive" : "You sell"} ≈ {fiatTokenPreview.toFixed(6)}{" "}
                    {fiatToken}
                  </span>
                  <span>
                    Wallet: {(portfolio.balances[fiatToken] ?? 0).toFixed(4)} {fiatToken}
                  </span>
                </div>

                {fiatError && (
                  <p role="alert" style={{ color: "#ff7b7b", fontSize: "0.82rem", margin: "0 0 10px" }}>
                    {fiatError}
                  </p>
                )}

                <button
                  type="button"
                  className={styles.swapBtn}
                  onClick={handleFiatSubmit}
                  disabled={isSubmitting || Boolean(fiatError)}
                >
                  {isSubmitting
                    ? "Processing Order..."
                    : mode === "buy"
                      ? `Buy ${fiatToken} for $${numericFiatUsd || 0}`
                      : `Sell ${fiatToken} for $${numericFiatUsd || 0}`}
                </button>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
