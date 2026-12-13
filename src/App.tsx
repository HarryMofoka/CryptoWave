import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { HeroFeatureSection } from "./components/HeroFeatureSection/HeroFeatureSection";
import { OrbitSection } from "./components/OrbitSection/OrbitSection";
import { FinalSection } from "./components/FinalSection/FinalSection";
import { StarField } from "./components/common/StarField";
import { Footer } from "./components/Footer";
import { WalletConnectModal } from "./components/common/Modals/WalletConnectModal";
import { SwapModal } from "./components/common/Modals/SwapModal";
import { SecurityAuditModal } from "./components/common/Modals/SecurityAuditModal";
import { DAppBrowserModal } from "./components/common/Modals/DAppBrowserModal";
import { ToastNotification } from "./components/common/ToastNotification";
import {
  applyFiatOrderToPortfolio,
  applySwapToPortfolio,
  formatUsd,
  getTotalPortfolioUsd,
  loadPortfolioState,
  loadWalletSession,
  savePortfolioState,
  saveWalletSession,
  type PortfolioState,
  type SwapQuote,
  type TokenSymbol,
  type WalletSession,
} from "./lib/web3Service";

export function App() {
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [swapModalOpen, setSwapModalOpen] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [dappsModalOpen, setDappsModalOpen] = useState(false);

  const [walletSession, setWalletSession] = useState<WalletSession | null>(null);
  const [portfolio, setPortfolio] = useState<PortfolioState>(() => loadPortfolioState());
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Hydrate persisted wallet & portfolio state on client mount (SSR-safe)
  useEffect(() => {
    setWalletSession(loadWalletSession());
    setPortfolio(loadPortfolioState());
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string, type: "success" | "info" = "success") => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, type });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3500);
  };

  const handleConnectWallet = (session: WalletSession) => {
    setWalletSession(session);
    showToast(`Connected ${session.providerName} (${session.shortAddress})`, "success");
  };

  const handleDisconnectWallet = () => {
    saveWalletSession(null);
    setWalletSession(null);
    showToast("Disconnected wallet session.", "info");
  };

  const handleSwapExecute = (quote: SwapQuote) => {
    const next = applySwapToPortfolio(portfolio, quote);
    setPortfolio(next);
    savePortfolioState(next);
    showToast(
      `Swapped ${quote.inputAmount} ${quote.fromToken} for ${quote.estimatedOutput.toFixed(4)} ${quote.toToken}`,
      "success",
    );
  };

  const handleFiatExecute = (side: "buy" | "sell", token: TokenSymbol, usdAmount: number) => {
    const { next, tokenDelta, error } = applyFiatOrderToPortfolio(portfolio, side, token, usdAmount);
    if (error) {
      showToast(error, "info");
      return;
    }
    setPortfolio(next);
    savePortfolioState(next);
    showToast(
      `${side === "buy" ? "Bought" : "Sold"} ${tokenDelta.toFixed(5)} ${token} (${formatUsd(usdAmount)})`,
      "success",
    );
  };

  const handleDappLaunch = (dappName: string) => {
    showToast(`Opened ${dappName} in a new tab`, "info");
  };

  const totalUsdFormatted = formatUsd(getTotalPortfolioUsd(portfolio));
  const btcBalanceFormatted = portfolio.balances.BTC.toFixed(5);

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
        <StarField />
        <main>
          <HeroFeatureSection
            onOpenWalletModal={() => setWalletModalOpen(true)}
            connectedAddress={walletSession?.shortAddress ?? null}
            walletBalance={btcBalanceFormatted}
            secondaryBalance={totalUsdFormatted}
            recentActivity={portfolio.history}
            onOpenSwapModal={() => setSwapModalOpen(true)}
            onOpenAuditModal={() => setAuditModalOpen(true)}
            onOpenDAppsModal={() => setDappsModalOpen(true)}
          />
          <OrbitSection />
          <FinalSection
            onOpenSwapModal={() => setSwapModalOpen(true)}
            onOpenDAppsModal={() => setDappsModalOpen(true)}
          />
        </main>
        <Footer
          onShowToast={showToast}
          onOpenWalletModal={() => setWalletModalOpen(true)}
          onOpenAuditModal={() => setAuditModalOpen(true)}
        />

        <WalletConnectModal
          isOpen={walletModalOpen}
          onClose={() => setWalletModalOpen(false)}
          currentSession={walletSession}
          onConnect={handleConnectWallet}
          onDisconnect={handleDisconnectWallet}
        />

        <SwapModal
          isOpen={swapModalOpen}
          onClose={() => setSwapModalOpen(false)}
          portfolio={portfolio}
          onExecuteSwap={handleSwapExecute}
          onExecuteFiat={handleFiatExecute}
        />

        <SecurityAuditModal
          isOpen={auditModalOpen}
          onClose={() => setAuditModalOpen(false)}
          walletSession={walletSession}
        />

        <DAppBrowserModal
          isOpen={dappsModalOpen}
          onClose={() => setDappsModalOpen(false)}
          onLaunch={handleDappLaunch}
        />

        <ToastNotification
          message={toast?.message ?? null}
          type={toast?.type}
          onClose={() => setToast(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
