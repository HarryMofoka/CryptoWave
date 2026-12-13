# CryptoWave Architecture

## Overview

CryptoWave is a TanStack Start + React 19 + Vite 8 + Nitro web application presenting a dark-mode Web3 wallet landing experience paired with an interactive client-side wallet, swap, fiat buy/sell, dApp discovery, and runtime security audit sandbox.

## Directory Structure

```text
├── public/
│   └── favicon.svg                 # Self-hosted brand favicon
├── src/
│   ├── routes/
│   │   ├── __root.tsx              # Root document, SEO metadata, error boundary
│   │   ├── index.tsx               # Main landing route
│   │   └── about.tsx               # About, Privacy Policy, and Terms of Service
│   ├── lib/
│   │   ├── web3Service.ts          # EIP-1193 detection, sandbox wallet, swap/fiat engine, audit
│   │   ├── localAssets.ts          # Self-hosted inline SVG asset generators
│   │   └── telemetry.ts            # Optional client error reporting
│   ├── components/
│   │   ├── Navbar/                 # Top navigation and wallet connect menu
│   │   ├── HeroFeatureSection/     # Hero copy, interactive WalletCards, PromoCard
│   │   ├── WalletCard/             # BalanceCard, WalletCardHeader, MiniTokenBar, PaginationDots
│   │   ├── OrbitSection/           # Interactive protocol orbit carousel
│   │   ├── FinalSection/           # SwapCard, DAppsCard, FinalCopy
│   │   ├── common/Modals/          # Accessible WalletConnect, Swap, SecurityAudit, DAppBrowser modals
│   │   └── Footer.tsx              # Validated newsletter & legal links
│   └── styles/                     # CSS reset, design tokens, and global styles
├── tests/
│   └── cryptowave.test.mjs         # Node test runner verification suite
└── vite.config.ts                  # TanStack Start + Nitro build with HTTP security headers
```

## State & Persistence Model

- **Wallet Session (`cryptowave_wallet_v1`):** Detects an injected EIP-1193 provider (`window.ethereum`) when connecting MetaMask or Coinbase Wallet; falls back to a deterministic offline sandbox session when no browser extension is installed.
- **Portfolio & Activity (`cryptowave_portfolio_v1`):** Persists token balances (`BTC`, `ETH`, `SOL`, `USDC`), fiat USD balance, and recent swap/buy/sell transactions in `localStorage`.
- **Swap Validation:** Enforces positive input amounts, distinct token pairs, sufficient balance checks, 0.30% protocol fee accounting, and configurable slippage tolerance (`0.50%` or `1.00%`).
- **Security Headers:** Configured in `vite.config.ts` across dev, preview, and Nitro SSR routes (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
