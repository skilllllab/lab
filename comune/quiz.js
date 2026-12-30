'use strict';
/* «Quale app fa per te»: cinque domande, ogni risposta dà punti a qualche app; alla fine escono le tre con più punti.
   Le risposte restano sul dispositivo e non partono mai. */
const Quiz = (() => {
  const K = 'lab.quiz.v1';
  /* [risposta, il «perché» che si legge nel risultato, { app: punti }] */
  const D = [
    ['Cosa ti fa perdere più tempo?', [
      ['Il telefono: non so dove toccare', 'ti perdi con il telefono', { PhoneLab: 5, TruffaLab: 1 }],
      ['Il computer: ci metto una vita', 'il computer ti fa perdere tempo', { LearnLab: 5, TastieraLab: 4 }],
      ['Le giornate: arrivo a sera e non ho finito', 'vuoi finire quello che inizi', { FocusLab: 6 }],
      ['I clienti: preventivi, messaggi, pagamenti', 'lavori con i clienti', { PreventivoLab: 5, ProgettoLab: 2, SoldiLab: 1 }],
      ['Niente di particolare', '', { FocusLab: 2 }]]],
    ['Cosa ti piacerebbe saper fare?', [
      ['Suonare qualcosa', 'vuoi suonare', { PianoLab: 5, CanzoneLab: 2, RimaLab: 1 }], ['Cavarmela in inglese', 'vuoi cavartela in inglese', { EnglishLab: 5, ViaggioLab: 1 }],
      ['Ricordare meglio nomi, date e libri', 'vuoi ricordare meglio', { MemoryLab: 5, RipassoLab: 2, LibroLab: 1 }], ['Parlare senza bloccarmi', 'vuoi parlare senza bloccarti', { ParlaLab: 5, CreatorLab: 2 }],
      ['Usare bene l\'intelligenza artificiale', 'vuoi usare bene l\'AI', { RouterLab: 5, CodiceLab: 1 }], ['Programmare', 'vuoi provare a programmare', { CodiceLab: 5, TastieraLab: 2 }]]],
    ['Cosa ti aspetta nelle prossime settimane?', [
      ['Un viaggio', 'hai un viaggio in arrivo', { ViaggioLab: 5, EnglishLab: 2 }], ['Un esame o qualcosa da studiare', 'hai da studiare', { RipassoLab: 5, FocusLab: 3, MemoryLab: 2 }],
      ['Cercare lavoro', 'cerchi lavoro', { CurriculumLab: 5, ParlaLab: 2, EnglishLab: 1 }], ['Far quadrare i conti', 'vuoi far quadrare i conti', { SoldiLab: 5, 'O vinci o smetti': 1 }],
      ['Pubblicare dei video', 'vuoi pubblicare dei video', { VideoLab: 5, CreatorLab: 4 }], ['Le solite cose', '', { FocusLab: 3 }]]],
    ['Cosa ti farebbe stare meglio?', [
      ['Muovermi un po\'', 'vuoi muoverti di più', { SportLab: 5 }], ['Rallentare e respirare', 'vuoi rallentare', { RespiroLab: 5, LibroLab: 1 }],
      ['Leggere di più', 'vuoi leggere di più', { LibroLab: 5, NotizieLab: 4 }], ['Smettere di buttare soldi nel gioco', 'vuoi capire quanto ti costa il gioco', { 'O vinci o smetti': 6, SoldiLab: 2 }],
      ['Non cascare nelle truffe', 'non vuoi cascare nelle truffe', { TruffaLab: 5, PhoneLab: 1 }], ['Creare qualcosa di mio', 'vuoi creare qualcosa di tuo', { CanzoneLab: 5, RimaLab: 4, ProgettoLab: 3, VideoLab: 2, PianoLab: 1 }]]],
    ['Quanto tempo hai al giorno?', [
      ['Due minuti', 'hai due minuti al giorno', { RespiroLab: 2, NotizieLab: 2 }], ['Dieci minuti', 'hai dieci minuti al giorno', { RipassoLab: 1, SportLab: 1, TastieraLab: 1, EnglishLab: 1, LibroLab: 1 }],
      ['Mezz\'ora o più', 'hai tempo per imparare con calma', { PianoLab: 1, CodiceLab: 1, LearnLab: 1, CreatorLab: 1, MemoryLab: 1 }]]]];
  const n = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const B = (t, f, c) => { const b = n('button', c, t); b.type = 'button'; b.onclick = f; return b; };
  function ultime() { try { const d = JSON.parse(localStorage.getItem(K)); return Array.isArray(d?.app) ? d.app.filter(x => typeof x === 'string').slice(0, 3) : []; } catch { return []; } }
  function calcola(r, esiste) {
    const p = {}, perche = {}; r.forEach((i, q) => { const x = D[q][1][i]; if (!x) return; for (const a in x[2]) if (esiste(a)) { p[a] = (p[a] || 0) + x[2][a]; if (x[1]) (perche[a] ||= []).push([x[2][a], x[1]]); } });
    const l = Object.keys(p).sort((a, b) => p[b] - p[a]); for (const a of ['FocusLab', 'NotizieLab', 'RespiroLab']) if (l.length < 3 && !l.includes(a) && esiste(a)) l.push(a);
    /* FocusLab c'è sempre: aiuta a trovare il tempo per le altre */
    if (!l.slice(0, 3).includes('FocusLab') && esiste('FocusLab')) { l.splice(2, 0, 'FocusLab'); perche.FocusLab = [[1, 'ti aiuta a trovare il tempo per le altre due']]; }
    return l.slice(0, 3).map(a => ({ a, perche: (perche[a] || []).sort((x, y) => y[0] - x[0]).slice(0, 2).map(x => x[1]) }));
  }
  const CSS = `#quiz{width:min(640px,calc(100vw - 20px));padding:0;text-align:left;overflow:auto}#quiz .su{background:#2fc0b0;color:#07211f;padding:18px 22px 22px}#quiz .passi{display:flex;gap:6px;margin:0 0 16px;padding-right:58px}#quiz .passi i{flex:1;height:8px;border-radius:4px;background:rgba(7,33,31,.25)}#quiz .passi i.ok{background:#07211f}#quiz h2{font-size:clamp(1.6rem,7vw,2.4rem);line-height:1.02;margin:0;outline:0}#quiz .x{position:absolute;right:12px;top:8px;width:48px;height:48px;border:0;background:none;color:#07211f;font:700 1.9rem/1 var(--tit);cursor:pointer}
#quiz .giu{padding:18px 22px 22px;display:grid;gap:10px}#quiz .giu>button{font:700 1.08rem/1.25 var(--tit);text-align:left;min-height:56px;padding:10px 16px;border:2px solid var(--riga);border-radius:8px;background:none;color:var(--ink);cursor:pointer;transition:transform .15s,border-color .15s}#quiz .giu>button:hover{border-color:var(--ink);transform:translateX(4px)}#quiz .giu>button.ind{border:0;color:var(--mut);text-decoration:underline;text-underline-offset:3px;justify-self:start;padding-inline:0;min-height:48px;margin:0}
#quiz .ris{display:grid;grid-template-columns:72px minmax(0,1fr);gap:4px 14px;align-items:center;background:var(--c);color:var(--i);border-radius:10px;padding:14px;text-decoration:none;animation:arriva .45s cubic-bezier(.2,1.3,.4,1) both}#quiz .ris:nth-of-type(2){animation-delay:.12s}#quiz .ris:nth-of-type(3){animation-delay:.24s}@keyframes arriva{from{opacity:0;transform:translateY(24px)}}#quiz .ris .icn{width:62px;grid-row:span 2;justify-self:center}#quiz .ris b{font:800 1.4rem/1.1 var(--tit);align-self:end}#quiz .ris span{font-size:.98rem;line-height:1.35;align-self:start}#quiz .due{margin-top:6px}#quiz .due .tasto{background:var(--ink);color:var(--foglio);border-color:var(--ink)}#quiz .due .vuota{background:none;color:var(--ink)}`;
  let dlg = null;
  /* o: { app(nome) → {nome, frase, indirizzo, colori}, fatto(nomi), manda(nomi) } */
  function apri(o) {
    if (!dlg) { const s = n('style'); s.textContent = CSS; document.head.append(s); dlg = n('dialog'); dlg.id = 'quiz'; dlg.setAttribute('aria-labelledby', 'quizt'); dlg.onclick = e => { if (e.target === dlg) chiudi(); }; document.body.append(dlg); }
    const r = [], chiudi = () => dlg.close ? dlg.close() : dlg.removeAttribute('open');
    function testa(t, quanti) { const su = n('div', 'su'), p = n('div', 'passi'), h = n('h2', '', t), x = B('×', chiudi, 'x'); x.setAttribute('aria-label', 'Chiudi'); p.setAttribute('aria-hidden', 'true'); D.forEach((_, i) => p.append(n('i', i < quanti ? 'ok' : ''))); h.id = 'quizt'; h.tabIndex = -1; su.append(x, p, h); return su; }
    const metti = (...f) => { dlg.replaceChildren(...f); dlg.scrollTop = 0; dlg.querySelector('h2').focus({ preventScroll: true }); };
    function domanda(q) { const g = n('div', 'giu'); g.append(...D[q][1].map((x, i) => B(x[0], () => { r[q] = i; q + 1 < D.length ? domanda(q + 1) : risultato(); })), q ? B('Torna indietro', () => domanda(q - 1), 'ind') : ''); metti(testa(D[q][0], q), g); }
    function risultato() {
      const l = calcola(r, a => !!o.app(a)?.indirizzo), nomi = l.map(x => x.a), g = n('div', 'giu'), due = n('div', 'due'); try { localStorage.setItem(K, JSON.stringify({ app: nomi })); } catch { }
      l.forEach(({ a, perche }) => { const d = o.app(a), c = n('a', 'ris'), ic = Icone.fai(a); c.href = encodeURI(d.indirizzo); c.style.setProperty('--c', d.colori[0]); c.style.setProperty('--i', d.colori[1]); if (ic) c.append(ic); c.append(n('b', '', a), n('span', '', d.frase + (perche.length ? ' Te la consiglio perché ' + perche.join(' e ') + '.' : ''))); g.append(c); });
      due.append(B('Manda il risultato', () => o.manda(nomi), 'tasto'), B('Rifai il quiz', () => { r.length = 0; domanda(0); }, 'tasto vuota')); g.append(due); metti(testa('Parti da queste tre', D.length), g); o.fatto(nomi);
    }
    domanda(0); if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
  }
  return { apri, ultime, calcola, D };
})();
