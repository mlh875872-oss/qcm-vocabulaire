(() => {
  const style = document.createElement('style');
  style.textContent = `
.mode-switch{display:flex;gap:10px;margin:12px 0 14px}
.mode-switch button{flex:1;width:50%;min-height:58px;margin:0;font-size:18px;border:2px solid #123a6b;background:#fff;color:#123a6b}
.mode-switch button[aria-pressed="true"]{background:#123a6b;color:#fff}
.fc-flip{display:block;width:100%;min-height:300px;margin:0 0 12px;padding:20px;background:#fff;color:#16181d;border:3px solid #d8dbe2;text-align:left;box-shadow:0 2px 8px rgba(20,20,40,.08)}
.fc-front,.fc-back{display:block}
.fc-side-label{display:block;font-size:15px;font-weight:800;letter-spacing:.7px;text-transform:uppercase;color:#8a6d3b;margin-bottom:12px}
.fc-situation{display:block;font-size:25px;line-height:1.4;font-weight:700;margin:10px 0 26px;overflow-wrap:anywhere}
.fc-tap{display:block;text-align:center;font-size:17px;color:#5d6470;font-weight:600}
.fc-phrase{display:block;font-size:25px;line-height:1.4;font-weight:800;overflow-wrap:anywhere;margin:0 0 12px}
.fc-image{display:block;width:100%;max-height:45vh;object-fit:contain;border-radius:14px;background:#f4f1ea}
.fc-image-note{display:block;font-size:15px;font-weight:500;color:#5d6470;margin-top:8px}
.fc-rate{display:flex;gap:10px}
.fc-rate button{flex:1;min-width:0;min-height:66px;margin:0;padding:12px 8px;font-size:18px;line-height:1.25;overflow-wrap:anywhere}
#fcKnow{background:#23733b}
#fcReview{background:#a84327}
.fc-status{min-height:28px;margin:8px 0 0;color:#4a505b;font-size:16px;text-align:center}
@media(max-width:380px){.fc-rate{gap:8px}.fc-rate button{font-size:17px;padding:10px 6px}.fc-situation,.fc-phrase{font-size:23px}}
`;
  document.head.appendChild(style);
  document.querySelector('.sub').insertAdjacentHTML('afterend', `
<div class="mode-switch" role="group" aria-label="Choisir le mode d’entraînement">
  <button type="button" id="modeTrain" aria-pressed="true">Entraînement</button>
  <button type="button" id="modeFlash" aria-pressed="false">Flashcards</button>
</div>`);
  document.getElementById('card').insertAdjacentHTML('afterend', `
<section class="card hidden" id="flashCard" aria-label="Mode flashcards">
  <div class="badge"><span id="fcNumBadge">Phrase 1</span><span id="fcPoolBadge">1–20</span></div>
  <button type="button" class="fc-flip" id="fcFlip" aria-expanded="false" aria-label="Retourner la carte pour voir la phrase">
    <span class="fc-front" id="fcFront"><span class="fc-side-label">Situation</span><span class="fc-situation" id="fcSitText">…</span><span class="fc-tap">Appuie sur la carte pour voir la phrase</span></span>
    <span class="fc-back hidden" id="fcBack"><span class="fc-side-label">Phrase exacte et image-ancre</span><span class="fc-phrase" id="fcPhrase"></span><img class="fc-image" id="fcImg" alt=""><span class="fc-image-note">Regarde l’image pour ancrer la phrase.</span></span>
  </button>
  <div class="fc-rate hidden" id="fcRate" role="group" aria-label="Auto-notation"><button type="button" id="fcKnow">Je savais</button><button type="button" id="fcReview">À revoir</button></div>
  <p class="fc-status" id="fcStatus" role="status" aria-live="polite"></p>
</section>`);

  let flashOn = false, flashSteps = 0, flashQueue = [];
  const drawFlash = () => {
    let p = null;
    const ready = flashQueue.findIndex(x => x.due <= flashSteps);
    if (ready >= 0) p = byN[flashQueue.splice(ready, 1)[0].n];
    if (!p) {
      let list = pool().filter(x => !flashQueue.some(q => q.n === x.n));
      if (list.length > 1) list = list.filter(x => x.n !== lastN);
      if (!list.length && flashQueue.length) p = byN[flashQueue.shift().n];
      if (!p) {
        if (!list.length) list = pool();
        let total = 0;
        const ws = list.map(x => { const w = weight(x); total += w; return w; });
        let r = Math.random() * total;
        for (let i = 0; i < list.length; i++) { r -= ws[i]; if (r <= 0) { p = list[i]; break; } }
        if (!p) p = list[list.length - 1] || DATA[0];
      }
    }
    cur = p; lastN = p.n;
    document.getElementById('fcNumBadge').textContent = 'Phrase ' + p.n;
    document.getElementById('fcPoolBadge').textContent = S.de + '–' + S.seuil;
    document.getElementById('fcSitText').textContent = p.sit;
    document.getElementById('fcPhrase').textContent = p.t;
    const img = document.getElementById('fcImg'); img.src = p.img; img.alt = 'Image-ancre de la phrase ' + p.n;
    document.getElementById('fcFlip').setAttribute('aria-expanded', 'false');
    document.getElementById('fcFlip').setAttribute('aria-label', 'Retourner la carte pour voir la phrase');
    document.getElementById('fcFront').classList.remove('hidden');
    document.getElementById('fcBack').classList.add('hidden');
    document.getElementById('fcRate').classList.add('hidden');
    document.getElementById('fcStatus').textContent = flashQueue.length ? flashQueue.length + ' carte(s) à revoir plus tard.' : '';
  };
  const flip = () => {
    const back = document.getElementById('fcBack').classList.contains('hidden');
    document.getElementById('fcFront').classList.toggle('hidden', back);
    document.getElementById('fcBack').classList.toggle('hidden', !back);
    document.getElementById('fcRate').classList.toggle('hidden', !back);
    document.getElementById('fcFlip').setAttribute('aria-expanded', String(back));
    document.getElementById('fcFlip').setAttribute('aria-label', back ? 'Phrase et image-ancre' : 'Retourner la carte pour voir la phrase');
  };
  const rate = knew => {
    const p = cur, st = S.stats[p.n] || {ok:0,ko:0}; S.tries++;
    if (knew) { st.ok++; S.exact++; S.streak++; S.best = Math.max(S.best || 0, S.streak); st.last = 'ok'; }
    else { st.ko++; S.streak = 0; st.last = 'ko'; flashQueue = flashQueue.filter(x => x.n !== p.n); flashQueue.push({n:p.n,due:flashSteps + 4}); }
    st.score = knew ? 100 : 0; S.stats[p.n] = st; save(); updateStats(); flashSteps++; drawFlash();
  };
  const baseSetRange = window.setRange;
  window.setRange = (low, high, changed) => {
    baseSetRange(low, high, changed);
    flashQueue = flashQueue.filter(x => x.n >= S.de && x.n <= S.seuil);
    if (flashOn) drawFlash();
    document.getElementById('fcPoolBadge').textContent = S.de + '–' + S.seuil;
  };
  document.getElementById('modeTrain').onclick = () => {
    flashOn = false; document.getElementById('modeTrain').setAttribute('aria-pressed','true'); document.getElementById('modeFlash').setAttribute('aria-pressed','false');
    document.getElementById('card').classList.remove('hidden'); document.getElementById('flashCard').classList.add('hidden'); document.getElementById('discuss').classList.add('hidden'); render(false); window.scrollTo({top:0,behavior:'smooth'});
  };
  document.getElementById('modeFlash').onclick = () => {
    flashOn = true; document.getElementById('modeTrain').setAttribute('aria-pressed','false'); document.getElementById('modeFlash').setAttribute('aria-pressed','true');
    document.getElementById('card').classList.add('hidden'); document.getElementById('flashCard').classList.remove('hidden'); document.getElementById('discuss').classList.add('hidden'); drawFlash(); window.scrollTo({top:0,behavior:'smooth'});
  };
  document.getElementById('fcFlip').onclick = flip;
  document.getElementById('fcKnow').onclick = () => rate(true);
  document.getElementById('fcReview').onclick = () => rate(false);
})();
