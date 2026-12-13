import { HeadContent, Scripts, createRootRoute, Link } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { useEffect } from "react";
import { reportClientError } from "../lib/telemetry";
import "../styles/reset.css";
import "../styles/tokens.css";
import "../styles/global.css";

function RootErrorComponent({ error, reset }: ErrorComponentProps) {
  useEffect(() => {
    reportClientError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        background: "#090b10",
        color: "#f4f6fb",
      }}
    >
      <div style={{ maxWidth: "480px", textAlign: "center" }}>
        <h1 style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>Something went wrong</h1>
        <p style={{ opacity: 0.78, marginBottom: "1.5rem" }}>
          CryptoWave encountered an unexpected rendering error. You can retry or return home.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              padding: "0.65rem 1.25rem",
              borderRadius: "999px",
              background: "#4d86f7",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Try Again
          </button>
          <Link
            to="/"
            style={{
              padding: "0.65rem 1.25rem",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#fff",
              textDecoration: "none",
            }}
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRoute({
  errorComponent: RootErrorComponent,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CryptoWave — Non-Custodial Web3 Wallet & Swap Sandbox" },
      {
        name: "description",
        content:
          "CryptoWave is an interactive Web3 wallet, multi-chain swap, fiat on-ramp, and runtime security audit platform built with TanStack Start and React 19.",
      },
      { name: "author", content: "Harry Mofoka" },
      { property: "og:title", content: "CryptoWave — Non-Custodial Web3 Wallet & Swap Sandbox" },
      {
        property: "og:description",
        content:
          "Explore non-custodial wallet connection, slippage-guarded swaps, dApp discovery, and runtime security checks.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
