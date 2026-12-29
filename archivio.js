'use strict';
/* Il diario e il libro non stanno in questo spazio pubblico. Il diario vive su questo dispositivo e, se c'è la chiave,
   anche in uno spazio GitHub privato, da cui arriva il libro. Senza chiave l'app funziona lo stesso.
   Spazio privato: dati/ (libro.json, foto-N.bin) e mie/diario.json. */
{
const $ = s => document.getElementById(s), API = 'https://api.github.com/repos/', MIE = 'mie/diario.json';
const apri = () => new Promise((s, n) => { const r = indexedDB.open('svezzamento', 1); r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('file'); }; r.onsuccess = () => s(r.result); r.onerror = () => n(r.error); });
let bd; const tx = async (st, m, f) => { bd ||= apri(); const d = await bd; return new Promise((s, n) => { const t = d.transaction(st, m), r = f(t.objectStore(st)); t.oncomplete = () => s(r?.result); t.onerror = t.onabort = () => n(t.error); }); };
const leggi = (st, k) => tx(st, 'readonly', o => o.get(k)), scrivi = (st, k, v) => tx(st, 'readwrite', o => o.put(v, k));
let chiave = '', repo = '', mie = {}, sporco = false, ultimo = 0, ascolta = [], ver = 0;

class Err extends Error { constructor(c) { super('GitHub ' + c); this.codice = c; } }
async function api(p, o = {}) {
  const r = await fetch(API + repo + p, { cache: 'no-store', ...o, headers: { Authorization: 'Bearer ' + chiave, Accept: o.raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } });
  if (!r.ok) throw new Err(r.status); return r;
}
const blob = async sha => (await api('/git/blobs/' + sha, { raw: true })).blob();
const albero = async () => { const t = await (await api('/git/trees/HEAD?recursive=1')).json(); return new Map(t.tree.filter(x => x.type === 'blob').map(x => [x.path, x.sha])); };
const b64 = s => { const u = new TextEncoder().encode(s); let b = ''; for (let i = 0; i < u.length; i += 32768) b += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(b); };

/* Ogni voce ha la sua data { v, t }. Fra due versioni vale la più recente, e v nullo vuol dire eliminata. */
const unisci = (a, b) => { const o = structuredClone(a); for (const [c, L] of Object.entries(b || {})) { o[c] ||= {}; for (const [k, x] of Object.entries(L)) if (!o[c][k] || x.t > o[c][k].t) o[c][k] = x; } return o; };
const avvisa = che => ascolta.forEach(f => f(che));

let ora = null, dopo = false, tim;
function sincronizza() { clearTimeout(tim); if (!chiave) return Promise.resolve(); if (ora) { dopo = true; return ora; } return ora = giro().finally(() => { ora = null; if (dopo) { dopo = false; sincronizza(); } }); }
async function giro() {
  if (!navigator.onLine) return di(sporco ? 'Senza rete. Le modifiche partiranno appena torna.' : 'Senza rete');
  di('Aggiorno…');
  try {
    let T; for (let prova = 0; ; prova++) {
      T = await albero(); const sha = T.get(MIE), noto = await leggi('kv', 'shaMie');
      if (sha && sha !== noto) { const r = JSON.parse(await (await blob(sha)).text()); mie = unisci(mie, r); await scrivi('kv', 'mie', mie); await scrivi('kv', 'shaMie', sha); avvisa('diario'); }
      if (sporco) {
        const inviato = JSON.stringify(mie), v = ver;
        try { const r = await (await api('/contents/' + MIE, { method: 'PUT', body: JSON.stringify({ message: 'Aggiornamento dall’app', content: b64(inviato), ...(sha ? { sha } : {}) }) })).json(); await scrivi('kv', 'shaMie', r.content.sha); if (v === ver) sporco = false; else dopo = true; await scrivi('kv', 'sporco', sporco); }
        catch (e) { if ((e.codice === 409 || e.codice === 422) && prova < 3) continue; throw e; }
      }
      break;
    }
    ultimo = Date.now(); await libro(T); di('Tutto salvato nel tuo spazio privato');
  } catch (e) { console.warn(e); di(e.codice === 401 ? 'La chiave non è più valida. Il diario resta su questo dispositivo.' : e.codice === 403 ? 'GitHub ha rifiutato la richiesta. La chiave potrebbe non avere il permesso di scrittura.' : e.codice === 404 ? 'Con questa chiave lo spazio privato non si apre.' : 'Aggiornamento rimandato. Riprovo più tardi.', [401, 403, 404].includes(e.codice)); }
}
/* scarica il libro e le foto, solo se mancano o sono cambiati */
async function libro(T, passo) {
  const L = [...T].filter(([p]) => /^dati\/(libro\.json|foto-\d+\.bin)$/.test(p)).sort(([a], [b]) => /libro/.test(b) - /libro/.test(a)), manca = [];
  for (const [p, sha] of L) if ((await leggi('file', p))?.sha !== sha) manca.push([p, sha]);
  let n = 0; const uno = async ([p, sha]) => { const b = await blob(sha); if (/json$/.test(p)) JSON.parse(await b.text()); await scrivi('file', p, { sha, blob: b }); passo?.(++n, manca.length); avvisa(p); };
  if (/libro/.test(manca[0]?.[0])) await uno(manca.shift());
  await Promise.all(Array.from({ length: 3 }, async () => { while (manca.length) await uno(manca.shift()); }));
}
const di = (t, err) => { $('stato').textContent = t; $('richiave').hidden = !err; };
const bottoni = () => { $('ora').hidden = $('altro').hidden = !chiave; $('apri').hidden = !!chiave; if (!chiave) di('Il diario è solo su questo dispositivo.'); };
function avviso() { if ($('nuovo')) return; const d = document.createElement('div'); d.id = 'nuovo'; d.setAttribute('role', 'status'); d.innerHTML = '<span>L’app è stata aggiornata.</span><button type="button">Ricarica</button>'; d.lastChild.onclick = () => location.reload(); document.body.append(d); }
window.Avviso = avviso;

window.Dati = {
  prendi: (c, id) => mie[c]?.[id]?.v ?? null,
  tutti: c => Object.entries(mie[c] || {}).filter(([, x]) => x.v !== null).map(([id, x]) => [id, x.v]),
  metti(c, id, v, lento) {
    (mie[c] ||= {})[id] = { v: v === null ? null : structuredClone(v), t: Math.max(Date.now(), (mie[c][id]?.t || 0) + 1) }; sporco = true; ver++;
    tx('kv', 'readwrite', o => { o.put(mie, 'mie'); o.put(true, 'sporco'); }).catch(() => di('Questo browser non riesce a conservare il diario.'));
    if (chiave) { clearTimeout(tim); tim = setTimeout(sincronizza, lento ? 25000 : 1500); }
  },
  su: f => { ascolta.push(f); }, file: async n => (await leggi('file', 'dati/' + n))?.blob, collegato: () => !!chiave, collega: () => ingresso()
};

/* Uscita: prima si salva, poi si cancella solo ciò che appartiene a quest'app */
async function esci() {
  if (chiave && sporco) { await sincronizza(); if (sporco) return di('Prima di uscire serve la rete, per non perdere le ultime modifiche.'); }
  (await bd)?.close(); await new Promise(s => { const r = indexedDB.deleteDatabase('svezzamento'); r.onsuccess = r.onerror = r.onblocked = s; }); try { localStorage.removeItem('svezzamento-vista'); } catch { /* memoria non disponibile */ } location.href = location.pathname;
}
/* Un altro dispositivo si collega con un codice QR. La chiave viaggia dopo il cancelletto, che il browser non invia a nessun server. */
const codice = () => btoa(JSON.stringify([chiave, repo])).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const daLink = () => { const m = /^#(apri|icona)=([\w-]+)$/.exec(location.hash); if (!m) return null; history.replaceState(null, '', location.pathname); try { const [k, r] = JSON.parse(atob(m[2].replace(/-/g, '+').replace(/_/g, '/'))); return { k: String(k), r: String(r), icona: m[1] === 'icona' }; } catch { return null; } };
/* L'icona dell'app installata porta con sé il collegamento con la chiave. Se il browser svuota la memoria, all'apertura successiva l'app si ricollega da sola.
   Senza chiave la scheda di installazione si dichiara solo quando si preme «Installa l'app» (installa.js), così un'app già installata non perde la sua. */
async function icona() {
  if (!chiave) return;
  try {
    const B = new URL('./', location).href.split(/[?#]/)[0], m = await (await fetch('manifest.webmanifest')).json(), l = document.querySelector('link[rel=manifest]') || document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'manifest' }));
    m.id = new URL(m.id, B).href; m.scope = B; m.start_url = B + '#icona=' + codice(); for (const i of m.icons) i.src = new URL(i.src, B).href;
    const v = l.href; l.href = URL.createObjectURL(new Blob([JSON.stringify(m)], { type: 'application/manifest+json' })); if (v.startsWith('blob:')) URL.revokeObjectURL(v);
  } catch (e) { console.warn(e); }
}
async function altro() {
  if (!window.qrcode) await new Promise((s, n) => { const e = document.createElement('script'); e.src = 'lib/qr.js'; e.onload = s; e.onerror = n; document.head.append(e); });
  const q = qrcode(0, 'L'); q.addData(location.origin + location.pathname + '#apri=' + codice()); q.make();
  const n = q.getModuleCount(); let p = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) p += `M${x + 4} ${y + 4}h1v1h-1z`;
  const d = $('qr'); d.innerHTML = `<h2>Collega un telefono</h2><p>Inquadra il codice con la fotocamera e apri il link. L’app si apre già con il libro e il diario.</p><svg viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="Codice QR" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path fill="#000" d="${p}"/></svg><p class="muto">Il codice contiene la tua chiave. Mostralo solo a chi deve usare questo diario.</p><form method="dialog"><button class="b p">Chiudi</button></form>`; d.onclose = () => { d.innerHTML = ''; }; $('imp').close(); d.showModal();
}
function ingresso(err, l) {
  const d = $('ingresso'), m = $('imsg'); m.textContent = err || ''; if ($('imp').open) $('imp').close(); if (!d.open) d.showModal();
  $('iform').onsubmit = async e => {
    e.preventDefault(); const b = $('ib'), prima = [chiave, repo]; b.disabled = true; chiave = $('ik').value.trim(); repo = $('ir').value.trim().replace(/^https:\/\/github\.com\//, '').replace(/\.git$|\/$/g, '');
    try {
      m.textContent = 'Apro lo spazio privato…'; const T = await albero(); if (!T.has('dati/libro.json')) throw Error('vuoto');
      await tx('kv', 'readwrite', o => { o.put(chiave, 'chiave'); o.put(repo, 'repo'); }); $('ik').value = ''; navigator.storage?.persist?.().catch(() => {}); bottoni(); icona();
      await libro(T, (n, t) => { m.textContent = `Scarico il libro, ${n} di ${t}`; }); m.textContent = ''; d.close(); sincronizza(); avvisa('collegato');
    } catch (x) { const salvata = await leggi('kv', 'chiave').catch(() => 0); if (salvata !== chiave || !chiave) [chiave, repo] = prima; m.textContent = x.codice === 401 ? 'GitHub non riconosce questa chiave.' : x.codice === 404 || x.codice === 403 ? 'La chiave non apre questo spazio. Controlla che valga per svezzamento-dati.' : x.message === 'vuoto' || x.codice === 409 ? 'Lo spazio privato non contiene ancora il libro.' : 'Non riesco a collegarmi a GitHub. Controlla la rete e riprova.'; }
    b.disabled = false;
  };
  if (l) { $('ik').value = l.k; $('ir').value = l.r; $('iform').requestSubmit(); }
}
(async () => {
  const l = daLink(); let guasto = false;
  try { [chiave, repo, mie, sporco] = await Promise.all(['chiave', 'repo', 'mie', 'sporco'].map(k => leggi('kv', k))); } catch { guasto = true; }
  chiave ||= ''; repo ||= ''; mie ||= {}; sporco = !!sporco;
  $('esci').onclick = () => { const b = $('esci'); if (b.dataset.si) return esci(); b.dataset.si = 1; if (chiave) di('Se l’app è installata su questo dispositivo, dopo disinstallala, perché la sua icona conserva la chiave.'); b.textContent = chiave ? 'Conferma, togli tutto da questo dispositivo' : 'Conferma, il diario andrà perso'; setTimeout(() => { delete b.dataset.si; b.textContent = 'Togli i dati da questo dispositivo'; }, 6000); };
  $('ora').onclick = sincronizza; $('apri').onclick = () => ingresso(); $('richiave').onclick = () => ingresso('Inserisci una chiave nuova. Le modifiche restano salvate.'); $('altro').onclick = altro;
  addEventListener('hashchange', () => { if (location.hash.startsWith('#apri=')) location.reload(); else if (location.hash.startsWith('#icona=')) history.replaceState(null, '', location.pathname); });
  /* memoria svuotata, ma l'app è stata aperta dalla sua icona */
  if (l?.icona && !chiave) { chiave = l.k; repo = l.r; try { await tx('kv', 'readwrite', o => { o.put(chiave, 'chiave'); o.put(repo, 'repo'); }); navigator.storage?.persist?.().catch(() => {}); } catch { /* vale per questa volta */ } }
  bottoni(); icona(); if (guasto) di('Questo browser non permette di conservare i dati. Prova fuori dalla navigazione privata.');
  const s = document.createElement('script'); s.src = 'app.js'; s.onload = () => { if (l && !l.icona && l.k !== chiave) ingresso('', l); else sincronizza(); }; document.body.append(s);
  const torna = () => { if (!chiave) return; if (document.visibilityState === 'hidden') { if (sporco) sincronizza(); } else if (sporco || Date.now() - ultimo > 6e4) sincronizza(); };
  document.addEventListener('visibilitychange', torna); addEventListener('online', torna);
})();
}
