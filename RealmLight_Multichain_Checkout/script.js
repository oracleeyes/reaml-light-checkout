
(function(){
  const state = {
    chain: 'ethereum',
    wallet: window.REALMLIGHT.wallet,
    chains: window.REALMLIGHT.chains
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function setActiveChain(chain){
    state.chain = chain;
    const meta = state.chains[chain];
    $('#chainLabel').textContent = `Chain: ${meta.label}`;
    // Update QR (encode chain label + address so users scanning know the target)
    const data = `${meta.label} | ${state.wallet}`;
    $('#qrImg').src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(data)}`;
    // Highlight active
    $$('.chain-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.chain===chain));
  }

  function copyWallet(){
    navigator.clipboard.writeText(state.wallet).then(()=>{
      const btn = $('#copyBtn');
      const old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(()=> btn.textContent = old, 900);
    });
  }

  function validateTx(){
    const tx = $('#txid').value.trim();
    const out = $('#result');
    out.hidden = false;
    if(!tx.startsWith('0x') || tx.length < 66){
      out.textContent = '❌ Invalid TX format. Paste a full 0x… transaction hash from the selected chain.';
      return;
    }
    out.textContent = `✅ TX format looks valid for ${state.chains[state.chain].label}. Manual verification will proceed.\n\nTip: Enable auto-verify server to confirm on-chain and unlock download instantly.`;
  }

  // Events
  $$('.chain-btn').forEach(btn => btn.addEventListener('click', () => setActiveChain(btn.dataset.chain)));
  $('#copyBtn').addEventListener('click', copyWallet);
  $('#checkBtn').addEventListener('click', validateTx);

  // init
  setActiveChain(state.chain);
})();
