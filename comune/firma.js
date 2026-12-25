'use strict';
/* Chi c'è dietro alla suite. Gli indirizzi si cambiano solo qui; se uno è vuoto, il suo pulsante non compare. */
const Firma = (() => {
  const SITO = 'https://skilllllab.com/', LINK = [['Vai al sito', SITO], ['Instagram', 'https://www.instagram.com/skilllllab/'], ['Facebook', 'https://www.facebook.com/profile.php?id=61596789593102']];
  const n = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const fuori = (t, u, c) => { const a = n('a', c, t); a.href = u; a.target = '_blank'; a.rel = 'noopener'; return a; };
  const CSS = `#firma{background:#0b0f10;color:#fff}#firma .dentro{display:grid;gap:22px 50px;padding-block:44px 46px}#firma .chi{margin:0 0 8px;font-weight:600;color:#c9d3d5}#firma h2{font-size:clamp(2.1rem,9.5vw,4rem);line-height:.95;margin:0 0 14px}#firma .q{display:inline-block;color:#2fc0b0}#firma p{margin:0 0 18px;max-width:52ch;font-size:1.08rem}
#firma .due a{display:inline-flex;align-items:center;min-height:52px;padding:0 20px;border-radius:6px;border:2px solid #fff;color:#fff;font-weight:700;text-decoration:none}#firma .due a:first-child{background:#fff;color:#0b0f10}#firma a:focus-visible{outline-color:#2fc0b0}
#firma ul{list-style:none;margin:0;padding:0;display:grid;gap:2px;font:800 clamp(1.25rem,5.4vw,1.9rem)/1.15 var(--tit)}#firma li{display:flex;gap:14px;align-items:center;padding:13px 0;border-bottom:1px solid #334043}#firma li:last-child{border:0}#firma li svg{flex:none;width:30px;height:30px}@media(min-width:860px){#firma .dentro{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:center}}
#firma .modulo{border-top:1px solid #334043;padding-top:26px;display:grid;gap:18px;grid-column:1/-1}#firma .modulo h3{font:800 clamp(1.5rem,6.4vw,2.2rem)/1.05 var(--tit);margin:0}#firma fieldset{border:0;margin:0;padding:0;min-width:0}#firma legend,#firma .modulo label.t{display:block;font-weight:700;margin:0 0 8px;padding:0}
#firma .scelte{display:flex;flex-wrap:wrap;gap:8px}#firma .scelte label{position:relative;display:inline-flex;align-items:center;min-height:48px;padding:0 16px;border:2px solid #5b6b6f;border-radius:6px;font-weight:700;cursor:pointer}#firma .scelte input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}#firma .scelte label:has(:checked){background:#2fc0b0;border-color:#2fc0b0;color:#0b0f10}#firma .scelte label:has(:focus-visible){outline:3px solid #fff;outline-offset:2px}
#firma .campi{display:grid;gap:18px}#firma .modulo input[type=text],#firma .modulo textarea{width:100%;box-sizing:border-box;min-height:52px;padding:12px 14px;border:2px solid #5b6b6f;border-radius:6px;background:#fff;color:#0b0f10;font:inherit;font-size:1.05rem}#firma .modulo textarea{min-height:130px;resize:vertical}#firma .modulo [aria-invalid=true]{border-color:#ffb4a8}
#firma .manda{display:flex;flex-wrap:wrap;gap:10px}#firma .manda button{min-height:52px;padding:0 20px;border-radius:6px;border:2px solid #fff;background:none;color:#fff;font:inherit;font-weight:700;cursor:pointer}#firma .manda button:first-child{background:#2fc0b0;border-color:#2fc0b0;color:#0b0f10}#firma .modulo .esito{margin:0;min-height:1.5em;font-weight:600}#firma .modulo .nota{margin:0;font-size:1rem;color:#c9d3d5}@media(min-width:860px){#firma .campi.due2{grid-template-columns:1fr 1fr}}`;
  const SEGNI = ['M5 4h14v24H5zM22 10h5v18h-5M9 9h6M9 14h6M9 19h6', 'M3 6h26v20H3zM3 12h26M7 9h.1M11 9h.1', 'M16 3v5M16 24v5M3 16h5M24 16h5M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3M16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10z', 'M4 6h24v16H14l-7 6v-6H4zM10 14h.1M16 14h.1M22 14h.1'];
  const POSTA = 'skilllllab@gmail.com', COSE = ['Un sito', 'Un\'app', 'Un\'automazione', 'Risposte su WhatsApp', 'Non lo so ancora'];
  /* modulo per chi vuole un lavoro: niente server, il messaggio parte dalla posta di chi scrive */
  function modulo() {
    const f = n('form', 'modulo'), fs = n('fieldset'), sc = n('div', 'scelte'), es = n('p', 'esito'), dati = {}; f.id = 'contatto'; f.noValidate = true; es.setAttribute('role', 'status');
    COSE.forEach((t, i) => { const l = n('label'), r = n('input'); r.type = 'radio'; r.name = 'cosa'; r.value = t; r.checked = !i; l.append(r, t); sc.append(l); }); fs.append(n('legend', '', 'Cosa ti serve?'), sc);
    const campo = (k, t, tag, aiuto, max) => { const d = n('div'), l = n('label', 't', t), i = n(tag); if (tag === 'input') i.type = 'text'; i.id = 'fm-' + k; i.maxLength = max; i.placeholder = aiuto; l.htmlFor = i.id; i.oninput = () => { i.removeAttribute('aria-invalid'); es.textContent = ''; }; d.append(l, i); dati[k] = i; return d; };
    const due = n('div', 'campi due2'); due.append(campo('nome', 'Come ti chiami?', 'input', 'Maria', 80), campo('dove', 'Email o telefono per risponderti', 'input', 'Dove preferisci', 120));
    const testo = () => 'Cosa mi serve: ' + f.elements.cosa.value + '\nNome: ' + dati.nome.value.trim() + '\nPer rispondermi: ' + dati.dove.value.trim() + '\n\n' + dati.cosa.value.trim();
    const manca = () => { const v = [['nome', 'Scrivi il tuo nome.'], ['dove', 'Scrivi un\'email o un numero, così posso risponderti.'], ['cosa', 'Racconta in due righe cosa ti serve.']].find(([k]) => !dati[k].value.trim()); if (!v) return false; dati[v[0]].setAttribute('aria-invalid', 'true'); dati[v[0]].focus(); es.textContent = v[1]; return true; };
    const b1 = n('button', '', 'Prepara l\'email'), b2 = n('button', '', 'Copia il messaggio'), m = n('div', 'manda'); b1.type = 'submit'; b2.type = 'button'; m.append(b1, b2);
    f.onsubmit = e => { e.preventDefault(); if (manca()) return; es.textContent = 'Si apre la tua posta con il messaggio già scritto: premi Invia. Se non si apre, copia il messaggio e mandalo a ' + POSTA + '.'; location.href = 'mailto:' + POSTA + '?subject=' + encodeURIComponent('Richiesta: ' + f.elements.cosa.value + ' (da Suite Lab)') + '&body=' + encodeURIComponent(testo()); };
    b2.onclick = async () => { if (manca()) return; try { await navigator.clipboard.writeText(testo()); es.textContent = 'Copiato. Incollalo in un\'email a ' + POSTA + '.'; } catch (e) { es.textContent = 'Il browser non mi lascia copiare. Scrivi a ' + POSTA + '.'; } };
    const h = n('h3', '', 'Raccontami cosa vuoi costruire'), t = n('div', 'campi'); t.append(campo('cosa', 'Di cosa hai bisogno?', 'textarea', 'Ho un negozio e perdo tempo a rispondere sempre alle stesse domande.', 1500));
    f.append(h, fs, due, t, m, es, n('p', 'nota', 'Il messaggio lo mandi tu dalla tua posta: qui non resta salvato niente.')); return f;
  }
  function riquadro(qui) {
    const s = n('style'); s.textContent = CSS; document.head.append(s); const d = n('div', 'dentro'), a = n('div'), h = n('h2', '', 'Vuoi un\'app '), l = n('ul'), due = n('div', 'due');
    h.id = 'firmat'; qui.setAttribute('aria-labelledby', 'firmat'); h.append(n('span', 'q', 'fatta per te?')); due.append(...LINK.filter(x => x[1]).map(([t, u]) => fuori(t, u)));
    a.append(n('p', 'chi', 'Suite Lab è fatta da SkillllLab'), h, n('p', '', 'Se queste app ti piacciono, ne facciamo una per la tua attività: con il tuo nome e solo quello che ti serve. Racconta cosa ti fa perdere tempo e ti diciamo da dove partire.'), due);
    ['App su misura', 'Siti', 'Lavori ripetuti che si fanno da soli', 'Risposte ai clienti su WhatsApp'].forEach((t, i) => { const li = n('li'); li.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="#2fc0b0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + SEGNI[i] + '"/></svg>'; li.append(t); l.append(li); });
    d.append(a, l, modulo()); qui.replaceChildren(d);
  }
  /* riga piccola in fondo a ogni app */
  function riga() { const p = n('p', 'firma-riga', 'Fatta da '); p.append(fuori('SkillllLab', SITO)); return p; }
  return { riquadro, modulo, riga, SITO, LINK };
})();
