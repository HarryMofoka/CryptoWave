/**
 * Self-hosted SVG data-URI assets for CryptoWave.
 * Eliminates all external hotlinked images so the app works 100% offline
 * with zero third-party asset dependencies or privacy leaks.
 */

function toDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function makeTokenBadgeSvg(symbol: string, bg: string, fg = "#ffffff"): string {
  return toDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="g" cx="30%" cy="25%" r="75%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.28"/><stop offset="100%" stop-color="#000000" stop-opacity="0.2"/></radialGradient></defs><circle cx="32" cy="32" r="30" fill="${bg}"/><circle cx="32" cy="32" r="30" fill="url(#g)"/><circle cx="32" cy="32" r="29" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/><text x="32" y="38" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="20" fill="${fg}">${symbol}</text></svg>`,
  );
}

export const LOCAL_AVATAR_SVG = toDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4d86f7"/><stop offset="100%" stop-color="#ec6237"/></linearGradient></defs><circle cx="32" cy="32" r="32" fill="url(#a)"/><circle cx="32" cy="25" r="11" fill="#0b0d14" opacity="0.85"/><path d="M14 54c3-11 11-16 18-16s15 5 18 16" fill="#0b0d14" opacity="0.85"/></svg>`,
);

export const LOCAL_DOTS_SVG = toDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.5" fill="#fff"/><circle cx="18" cy="6" r="2.5" fill="#4d86f7"/><circle cx="6" cy="18" r="2.5" fill="#ec6237"/><circle cx="18" cy="18" r="2.5" fill="#fff"/></svg>`,
);

export const LOCAL_STARS_SVG = toDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 80"><g fill="#ffffff" opacity="0.55"><circle cx="18" cy="22" r="1.5"/><circle cx="64" cy="12" r="2"/><circle cx="110" cy="30" r="1.2"/><circle cx="156" cy="18" r="1.8"/><circle cx="198" cy="40" r="1.5"/><circle cx="42" cy="58" r="1.3"/><circle cx="132" cy="64" r="1.7"/></g></svg>`,
);

export const LOCAL_INTEGRATION_BOX_SVG = toDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="16" fill="#141824" stroke="rgba(255,255,255,0.16)" stroke-width="2"/></svg>`,
);

export function makeOrbitRingSvg(stroke: string, opacity = 0.25): string {
  return toDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><circle cx="300" cy="300" r="290" fill="none" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="1.5" stroke-dasharray="6 10"/></svg>`,
  );
}

export function makeOrbitTriangleSvg(direction: "left" | "right"): string {
  const pts = direction === "left" ? "10,60 110,10 110,110" : "110,60 10,10 10,110";
  return toDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><polygon points="${pts}" fill="rgba(77,134,247,0.14)" stroke="rgba(77,134,247,0.35)" stroke-width="1.5"/></svg>`,
  );
}

export function makeDappRowSvg(label: string, accent: string, featured = false): string {
  const bg = featured ? "#182038" : "#121521";
  const border = featured ? accent : "rgba(255,255,255,0.12)";
  return toDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 56"><rect x="1" y="1" width="318" height="54" rx="14" fill="${bg}" stroke="${border}" stroke-width="1.5"/><circle cx="28" cy="28" r="14" fill="${accent}" opacity="0.85"/><text x="54" y="26" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="#f4f6fb">${label}</text><text x="54" y="42" font-family="system-ui,sans-serif" font-size="10" fill="#8b95b0">Verified Web3 Protocol</text><rect x="242" y="16" width="60" height="24" rx="12" fill="rgba(255,255,255,0.08)"/><text x="272" y="32" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="#ffffff">Active</text></svg>`,
  );
}
