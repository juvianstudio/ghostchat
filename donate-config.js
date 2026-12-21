/**
 * Ghost Chat — Website Donations Configuration
 * --------------------------------------------
 * Paste your real links or wallet addresses below.
 * Any field left empty ("") automatically displays a clean "Coming Soon" state
 * on the website until you fill it in.
 *
 * After editing this file, upload it to GitHub (website/donate-config.js)
 * and the Donate section updates automatically across all 18 languages.
 */
window.GHOST_DONATE_CONFIG = {
  centralized: {
    // Ko-fi URL — supports Card, Apple Pay, Google Pay & PayPal (0% platform fee)
    // Example: "https://ko-fi.com/juvianstudio"
    kofi: "",

    // Skrill link OR Skrill email/handle (if an email is entered, the button copies it)
    // Example: "https://skrill.me/..." or "payments@example.com"
    skrill: "",

    // GitHub Sponsors URL (0% platform fee)
    // Example: "https://github.com/sponsors/juvianstudio"
    githubSponsors: "",

    // PayPal.me URL
    // Example: "https://paypal.me/juvianstudio"
    paypal: "",
  },

  crypto: {
    // Monero (XMR) — Most private & untraceable on-chain
    xmr: "",

    // Bitcoin (BTC) — Native SegWit (bc1...) recommended
    btc: "",

    // Ethereum / USDT / USDC (ERC-20 / Base / Arbitrum — 0x...)
    eth: "",

    // Solana (SOL) — Sub-cent fees & instant settlement
    sol: "",

    // Litecoin (LTC) — Fast & low-fee peer-to-peer digital cash
    ltc: "",
  },
};
