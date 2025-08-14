# RealmLight Kits — Multichain Crypto Checkout

Decentralized Web3 checkout for digital kits. Supports ETH, Base, BSC, and Polygon. Static site designed for GitHub Pages or any static host. TX validation is client-side format check by default; wire a serverless verifier to enable automatic on-chain confirmation and gated delivery.

## Deploy (GitHub Pages)
1. Upload all files in this folder to your repo root.
2. Settings → Pages → Build and deployment: Deploy from branch.
3. Branch `main`, folder `/ (root)` → Save.
4. After a minute, GitHub shows your public URL.

## Configure
- Edit wallet in `index.html` (window.REALMLIGHT.wallet).
- Enable/disable chains in the same config object.
- Styling in `style.css`; behavior in `script.js`.

## Next (Optional)
- Add a serverless function to check TX on-chain (Alchemy/Etherscan/RPC).
- On success, reveal download link for the product (IPFS CID or signed link).
