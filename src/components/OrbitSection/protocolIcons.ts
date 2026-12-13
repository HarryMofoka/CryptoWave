import { makeTokenBadgeSvg } from "../../lib/localAssets";

export interface ProtocolIcon {
  src: string;
  alt: string;
  /** px at the 1440 reference; the two "featured" icons (Bitcoin, MetaMask) are larger. */
  size: number;
  /** vertical offset in px, creates the gentle arc/dome curve within each row. */
  offsetY?: number;
}

// 22 unique self-hosted protocol icons across the 4 orbital rows.
export const topRows: ProtocolIcon[][] = [
  [
    { src: makeTokenBadgeSvg("B", "#2b3248"), alt: "Balancer", size: 50, offsetY: 15 },
    { src: makeTokenBadgeSvg("H", "#3949ab"), alt: "Helium", size: 60, offsetY: 3 },
    { src: makeTokenBadgeSvg("₿", "#f7931a"), alt: "Bitcoin", size: 100, offsetY: -15 },
    { src: makeTokenBadgeSvg("D", "#5c6bc0"), alt: "dYdX", size: 60, offsetY: 3 },
    { src: makeTokenBadgeSvg("X", "#23292f"), alt: "Ripple", size: 50, offsetY: 15 },
  ],
  [
    { src: makeTokenBadgeSvg("C", "#00acc1"), alt: "Compound", size: 60, offsetY: 12 },
    { src: makeTokenBadgeSvg("OP", "#ff0420"), alt: "Optimism", size: 68, offsetY: 0 },
    { src: makeTokenBadgeSvg("₮", "#26a17b"), alt: "Tether", size: 68, offsetY: -6 },
    { src: makeTokenBadgeSvg("Ξ", "#627eea"), alt: "Ethereum", size: 68, offsetY: -6 },
    { src: makeTokenBadgeSvg("A", "#b6509e"), alt: "Aave", size: 68, offsetY: 0 },
    { src: makeTokenBadgeSvg("L", "#00a3ff"), alt: "Lido", size: 50, offsetY: 15 },
  ],
];

export const bottomRows: ProtocolIcon[][] = [
  [
    { src: makeTokenBadgeSvg("K", "#43a047"), alt: "Kyber", size: 50, offsetY: -9 },
    { src: makeTokenBadgeSvg("U", "#ff007a"), alt: "Uniswap", size: 68, offsetY: 0 },
    { src: makeTokenBadgeSvg("BNB", "#f3ba2f", "#141414"), alt: "BNB", size: 68, offsetY: 6 },
    { src: makeTokenBadgeSvg("Q", "#2e9ad0"), alt: "Qtum", size: 68, offsetY: 6 },
    { src: makeTokenBadgeSvg("J", "#5e35b1"), alt: "Jupiter", size: 68, offsetY: 0 },
    { src: makeTokenBadgeSvg("F", "#1e88e5"), alt: "Fantom", size: 50, offsetY: -9 },
  ],
  [
    { src: makeTokenBadgeSvg("I", "#00897b"), alt: "Injective", size: 50, offsetY: -15 },
    { src: makeTokenBadgeSvg("E", "#8e24aa"), alt: "ENS", size: 60, offsetY: -3 },
    { src: makeTokenBadgeSvg("MM", "#f6851b"), alt: "MetaMask", size: 100, offsetY: 15 },
    { src: makeTokenBadgeSvg("◎", "#14f195", "#0b0d14"), alt: "Solana", size: 60, offsetY: -3 },
    { src: makeTokenBadgeSvg("G", "#3949ab"), alt: "The Graph", size: 50, offsetY: -15 },
  ],
];
