'use strict';
/* Installazione e uso senza rete */
{
const b = document.getElementById('inst'), ua = navigator.userAgent, app = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; let invito = null;
window.Installata = app; if (app) b.hidden = true;
const passi = /iPhone|iPad/.test(ua) ? 'Tocca Condividi e poi «Aggiungi alla schermata Home».' : /Android/.test(ua) ? 'Apri il menu del browser con i tre puntini e scegli «Installa app» oppure «Aggiungi a schermata Home».' : 'Apri il menu di Chrome con i tre puntini in alto a destra, poi «Trasmetti, salva e condividi» e «Installa pagina come app».';
window.Installa = async () => { if (invito) { const i = invito; invito = null; i.prompt(); if ((await i.userChoice).outcome === 'accepted') fatto(); return; } const d = document.getElementById('imp'); if (!d.open) d.showModal(); const p = document.getElementById('ipassi'); p.textContent = passi; p.hidden = false; };
const fatto = () => { window.Installata = true; b.hidden = true; document.querySelectorAll('[data-inst]').forEach(x => x.remove()); };
b.onclick = window.Installa; addEventListener('beforeinstallprompt', e => { e.preventDefault(); invito = e; }); addEventListener('appinstalled', fatto);
if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(e => console.warn(e)); const c = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (c) window.Avviso?.(); }); }
}
