/**
 * Configurable client-side error telemetry for CryptoWave.
 * Sends error payloads to `VITE_TELEMETRY_ENDPOINT` when configured;
 * otherwise logs cleanly to `console.error` in development without
 * transmitting data to any third-party service.
 */
export function reportClientError(error: unknown, context?: Record<string, unknown>): void {
  const err = error instanceof Error ? error : new Error(String(error));
  const payload = {
    name: err.name,
    message: err.message,
    stack: err.stack,
    context: context ?? {},
    timestamp: new Date().toISOString(),
  };

  const endpoint =
    typeof import.meta !== "undefined" && import.meta.env?.VITE_TELEMETRY_ENDPOINT
      ? String(import.meta.env.VITE_TELEMETRY_ENDPOINT).trim()
      : "";

  if (endpoint && typeof fetch === "function") {
    void fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // Never throw from error reporting.
    });
    return;
  }

  if (typeof console !== "undefined") {
    console.error("[CryptoWave]", payload.message, payload.context);
  }
}
