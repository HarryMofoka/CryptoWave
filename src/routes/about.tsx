import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--color-bg-canvas, #090b10)",
        color: "var(--color-text-primary, #f4f6fb)",
        padding: "4rem 1.5rem",
      }}
    >
      <div style={{ maxWidth: "760px", margin: "0 auto", display: "grid", gap: "2rem" }}>
        <Link
          to="/"
          style={{
            color: "#4d86f7",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "0.95rem",
          }}
        >
          ← Back to CryptoWave
        </Link>

        <section
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "20px",
            padding: "2rem",
          }}
        >
          <p style={{ textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.75rem", color: "#4d86f7", marginBottom: "0.5rem" }}>
            About CryptoWave
          </p>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1rem" }}>
            Non-Custodial Web3 Interface &amp; Interactive Sandbox
          </h1>
          <p style={{ lineHeight: 1.7, opacity: 0.85 }}>
            CryptoWave is a modern Web3 landing page and interactive wallet prototype built with
            TanStack Start, React 19, Vite 8, and Framer Motion. When an EIP-1193 browser wallet
            extension is installed, CryptoWave connects directly to it; otherwise it runs a
            deterministic client-side sandbox backed by <code>localStorage</code>.
          </p>
        </section>

        <section
          id="privacy"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "20px",
            padding: "2rem",
          }}
        >
          <h2 style={{ fontSize: "1.35rem", fontWeight: 600, marginBottom: "0.75rem" }}>
            Privacy Policy
          </h2>
          <p style={{ lineHeight: 1.7, opacity: 0.82 }}>
            CryptoWave does not collect private keys, seed phrases, or personal financial records.
            Sandbox wallet sessions, swap history, and newsletter entries stay locally in your
            browser&apos;s <code>localStorage</code> unless an optional telemetry endpoint is
            explicitly configured via <code>VITE_TELEMETRY_ENDPOINT</code>.
          </p>
        </section>

        <section
          id="terms"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "20px",
            padding: "2rem",
          }}
        >
          <h2 style={{ fontSize: "1.35rem", fontWeight: 600, marginBottom: "0.75rem" }}>
            Terms of Service
          </h2>
          <p style={{ lineHeight: 1.7, opacity: 0.82 }}>
            CryptoWave is provided under the MIT License as an educational and portfolio prototype.
            Swap quotes and fiat buy/sell flows run in client-side sandbox simulation mode and do
            not execute mainnet custody transfers.
          </p>
        </section>
      </div>
    </main>
  );
}
