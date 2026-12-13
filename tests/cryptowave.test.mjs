import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const srcDir = path.join(rootDir, "src");

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

test("no third-party qclay.design hotlinks or Lovable placeholders remain in src/", () => {
  const files = walkFiles(srcDir);
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    assert.equal(
      /qclay\.design/i.test(content),
      false,
      `Found external qclay.design URL in ${path.relative(rootDir, file)}`,
    );
    assert.equal(
      /Lovable App|Lovable Generated Project|reportLovableError/i.test(content),
      false,
      `Found Lovable template leftover in ${path.relative(rootDir, file)}`,
    );
  }
});

test("legacy dump and unused starter files are removed", () => {
  assert.equal(fs.existsSync(path.join(rootDir, "CryptoWave.txt")), false);
  assert.equal(fs.existsSync(path.join(srcDir, "components", "Header.tsx")), false);
  assert.equal(fs.existsSync(path.join(srcDir, "components", "ThemeToggle.tsx")), false);
});

test("web3Service exports swap quote validation, fiat orders, and dynamic security audit", () => {
  const serviceSource = fs.readFileSync(path.join(srcDir, "lib", "web3Service.ts"), "utf8");
  assert.match(serviceSource, /export function calculateSwapQuote/);
  assert.match(serviceSource, /export function applySwapToPortfolio/);
  assert.match(serviceSource, /export function applyFiatOrderToPortfolio/);
  assert.match(serviceSource, /export function runDynamicSecurityAudit/);
  assert.match(serviceSource, /export function subscribeNewsletterEmail/);
});

test("all modals expose dialog accessibility attributes and Escape handling", () => {
  const modalsDir = path.join(srcDir, "components", "common", "Modals");
  const modalFiles = fs.readdirSync(modalsDir).filter((f) => f.endsWith(".tsx"));
  assert.ok(modalFiles.length >= 4);
  for (const file of modalFiles) {
    const content = fs.readFileSync(path.join(modalsDir, file), "utf8");
    assert.match(content, /role="dialog"/, `${file} missing role="dialog"`);
    assert.match(content, /aria-modal="true"/, `${file} missing aria-modal="true"`);
    assert.match(content, /Escape/, `${file} missing Escape key handler`);
  }
});

test("vite.config.ts configures SSR/preview security headers", () => {
  const viteConfig = fs.readFileSync(path.join(rootDir, "vite.config.ts"), "utf8");
  assert.match(viteConfig, /X-Content-Type-Options/);
  assert.match(viteConfig, /X-Frame-Options/);
  assert.match(viteConfig, /Referrer-Policy/);
});
