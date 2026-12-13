# CryptoWave

Non-custodial Web3 wallet landing page and interactive multi-chain sandbox built with **TanStack Start**, **React 19**, **TypeScript 6**, **Vite 8**, **Nitro**, and **Framer Motion**.

> **Prototype & Sandbox Notice:** When an EIP-1193 browser wallet extension (such as MetaMask or Coinbase Wallet) is present, CryptoWave connects to it via `window.ethereum`. When no extension is detected, CryptoWave automatically runs in an offline sandbox mode with `localStorage` persistence so every wallet, swap, fiat buy/sell, and security audit flow works cleanly out of the box without API keys.

## Features

- **EIP-1193 Wallet Detection + Sandbox Fallback:** Connects live browser wallets or launches a persisted sandbox session whose address and balances propagate across the navbar and wallet cards.
- **Validated Instant Swap & Fiat Buy/Sell:** Real-time swap quotes with `0.30%` protocol fee, configurable slippage tolerance (`0.50%` / `1.00%`), balance validation, same-token guards, and USD buy/sell tabs.
- **Dynamic Runtime Security Audit:** Evaluates secure browser context (HTTPS/localhost), active wallet binding, EIP-1193 signer availability, slippage guards, and self-hosted asset posture.
- **Verified Web3 dApp Directory:** Searchable directory linking directly to official protocol apps (`Uniswap`, `Aave`, `OpenSea`, `Lido`, `PancakeSwap`, `Raydium`).
- **100% Self-Hosted Assets & Accessible Modals:** Zero third-party hotlinked media, keyboard-accessible dialogs (`role="dialog"`, `aria-modal`, `Escape` close, scroll lock), and SSR security headers.

## Tech Stack

- **Framework:** TanStack Start + TanStack Router
- **UI:** React 19, CSS Modules, Framer Motion
- **Build & Server:** Vite 8 + Nitro
- **Language:** TypeScript 6
- **Testing:** Node.js built-in test runner (`node --test`)

## Getting Started

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` if you want to configure optional RPC or error telemetry endpoints.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server on port 3000 |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm test` | Run automated Node test suite |
| `npm run build` | Build production SSR & client bundles |
| `npm run preview` | Preview the production build locally |

## Documentation & License

- Architecture overview: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- License: [MIT](LICENSE)
