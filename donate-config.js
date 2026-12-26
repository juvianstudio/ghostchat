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
    kofi: "https://ko-fi.com/ghostchat",

    // Skrill link OR Skrill email/handle (if an email is entered, the button copies it)
    // Example: "https://skrill.me/..." or "payments@example.com"
    skrill: "",

    // PayPal.me URL
    // Example: "https://paypal.me/juvianstudio"
    paypal: "",
  },

  crypto: {
    // Monero (XMR) — Most private & untraceable on-chain
    xmr: "479oMpMPBBe3vRuhhxn9tz4YzNvhvrZphHiwZhE2mYmaFjGFYiFmQLncz7zkDxz7s7Yevfi1EwsvagGr4tHj27qxVQbEegc",

    // Bitcoin (BTC) — Native SegWit (bc1...) recommended
    btc: "bc1q288xrzn4c0z9rc2rejpfmt0mkkhtysmea2m5uh",

    // Ethereum / USDT / USDC (ERC-20 / Base / Arbitrum — 0x...)
    eth: "0xB0a5DbD82df39fba7f9E12A81D83244Ff3956781",

    // Solana (SOL) — Sub-cent fees & instant settlement
    sol: "5QThHWJKpRy7CPceEbtwSuT33Rmjio4rkJYGVTeiKbTq",

    // Litecoin (LTC) — Fast & low-fee peer-to-peer digital cash
    ltc: "ltc1q7cg2v2gfkgufaad9wal39f3hkw84wjlf0tdluy",
  },
};
