'use strict';
/* «Da provare subito»: novità su AI, app e strumenti che si possono usare davvero.
   Le raccoglie NotizieLab/raccogli.py (tema «pratico») ogni mezz'ora. Se non arrivano, il riquadro non si vede. */
const Novita = (() => {
  const LOCALE = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const DOVE = LOCALE ? 'NotizieLab/dati/' : 'https://raw.githubusercontent.com/skilllllab/lab/notizie/', TRE = 3, MAX = 24;
  const n = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const testo = (s, m) => typeof s === 'string' ? s.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').trim().slice(0, m) : '';
  const sicuro = l => { try { const u = new URL(l); return /^https?:$/.test(u.protocol) ? u.href : ''; } catch { return ''; } };
  function quando(q) { const g = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(q * 1000).setHours(0, 0, 0, 0)) / 864e5); return g <= 0 ? 'oggi' : g === 1 ? 'ieri' : g < 7 ? g + ' giorni fa' : new Date(q * 1000).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' }); }
  async function leggi(f) { const r = await fetch(DOVE + f, { cache: 'no-cache', signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined }); if (!r.ok) throw 0; return r.json(); }
  const CSS = `#novita{background:var(--foglio);border-bottom:2px solid var(--riga)}#novita .dentro{padding-block:26px 28px}#novita h2{font-size:clamp(1.7rem,7vw,2.6rem);line-height:1;margin:0 0 6px}#novita .sotto{margin:0 0 14px;color:var(--mut);max-width:56ch}
#novita .scelta{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}#novita .scelta button,#novita .altre{font:700 1rem var(--tit);min-height:46px;padding:0 16px;border:2px solid var(--ink);border-radius:6px;background:none;color:var(--ink);cursor:pointer}#novita .scelta button[aria-pressed=true]{background:var(--ink);color:var(--foglio)}
#novita ul{list-style:none;margin:0;padding:0;display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr))}
/* ogni novità è un cassetto della cassettiera: targhetta in alto, maniglia in basso */
#novita li{display:grid}#novita li a{position:relative;display:flex;flex-direction:column;gap:6px;background:var(--cas);color:#fff;text-decoration:none;border-radius:8px;padding:14px 16px 34px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.16),0 3px 0 rgba(0,0,0,.28);transition:transform .2s cubic-bezier(.2,.8,.3,1)}#novita li a:hover{transform:translateY(4px)}
#novita li a:after{content:"";position:absolute;left:50%;bottom:11px;width:64px;height:9px;margin-left:-32px;border-radius:5px;background:linear-gradient(#f4f6f6,#aab6ba)}
#novita .ai{--cas:#4a3aa8}#novita .app{--cas:#0f6157}#novita .targa{align-self:flex-start;background:#fff;color:#101719;font:800 .86rem var(--tit);padding:3px 9px;border-radius:3px}
#novita .tit{font:800 1.16rem/1.2 var(--tit);overflow-wrap:anywhere}#novita .rias{font-size:.95rem;line-height:1.4;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}#novita .da{font-size:.9rem;font-weight:600;margin-top:auto}#novita .altre{margin-top:14px}#novita .nota{margin:12px 0 0;font-size:.9rem;color:var(--mut);max-width:64ch}`;
  async function metti(qui) {
    qui.hidden = true; let l = [], nomi = {};
    try {
      const [d, i] = await Promise.all([leggi('pratico.json'), leggi('indice.json')]); if (Array.isArray(i.fonti)) for (const f of i.fonti) nomi[f.id] = testo(f.nome, 40);
      const visti = new Set(); for (const x of Array.isArray(d.notizie) ? d.notizie : []) { const v = { t: testo(x.t, 160), r: testo(x.r, 200), l: sicuro(x.l), q: Number(x.q) || 0, k: x.k === 'ai' ? 'ai' : 'app', f: nomi[x.f] || '' }; if (v.t && v.l && v.q && !visti.has(v.t)) { visti.add(v.t); l.push(v); } }
      l = l.sort((a, b) => b.q - a.q).slice(0, MAX);
    } catch { return; }
    if (l.length < TRE) return;
    const s = n('style'); s.textContent = CSS; document.head.append(s); let tipo = '', tutte = false;
    const d = n('div', 'dentro'), h = n('h2', '', 'Da provare subito'), sc = n('div', 'scelta'), u = n('ul'), al = n('button', 'altre'); h.id = 'novitat'; qui.setAttribute('aria-labelledby', 'novitat'); al.type = 'button';
    const PULS = [['', 'Tutte'], ['ai', 'AI'], ['app', 'App e strumenti']].filter(([k]) => !k || l.some(x => x.k === k)).map(([k, t]) => { const b = n('button', '', t); b.type = 'button'; b.onclick = () => { tipo = k; tutte = false; mostra(); }; sc.append(b); return [k, b]; });
    function mostra() {
      const v = l.filter(x => !tipo || x.k === tipo), quante = innerWidth < 700 ? 3 : 4; PULS.forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === tipo)));
      u.replaceChildren(...(tutte ? v : v.slice(0, quante)).map(x => { const li = n('li'), a = n('a', x.k); a.href = x.l; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.append(n('span', 'targa', x.k === 'ai' ? 'AI' : 'App'), n('span', 'tit', x.t)); if (x.r) a.append(n('span', 'rias', x.r)); a.append(n('span', 'da', [x.f, quando(x.q)].filter(Boolean).join(', '))); li.append(a); return li; }));
      al.hidden = v.length <= quante; al.textContent = tutte ? 'Mostrane meno' : 'Vedi le altre ' + (v.length - quante); if (v.length - quante === 1 && !tutte) al.textContent = 'Vedine un\'altra';
    }
    al.onclick = () => { tutte = !tutte; mostra(); }; mostra();
    d.append(h, n('p', 'sotto', 'Novità su AI, app e strumenti. Solo cose che puoi usare davvero: tocca e leggi come si fa.')); if (PULS.length > 2) d.append(sc);
    d.append(u, al, n('p', 'nota', 'Le sceglie un programma dai siti di tecnologia e gli articoli sono loro. Prima di installare un\'app controlla chi l\'ha fatta e quanto costa.')); qui.replaceChildren(d); qui.hidden = false;
  }
  return { metti };
})();
