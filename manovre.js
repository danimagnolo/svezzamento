'use strict';
/* Le manovre in movimento. Disegni dell'app, senza rete. Riferimento: linee guida ERC 2025, supporto vitale pediatrico.
   Un giro dura 6 secondi, cinque gesti e una pausa. */
window.Manovre = (() => {
  const P = '#f4c9a9', P2 = '#e3ad88', A = '#d59a72', A2 = '#bd8059', M = '#35536f', M2 = '#28435c', J = '#5b7690', J2 = '#48617a', T = '#ffffff', T2 = '#dbe7f0', R = '#c4161c', C = '#6b4226';
  const L = (x1, y1, x2, y2, w, c, k = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${k}/>`;
  const S = (d, w, c, k = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${k}/>`;
  const conta = `<g class="mn-c"><circle cx="40" cy="42" r="28" fill="#17324d"/>${[1, 2, 3, 4, 5].map(n => `<text x="40" y="54" text-anchor="middle" font-size="36" fill="#fff" style="font-family:'Averia Serif Libre',Georgia,serif;font-weight:700;animation-delay:${n - 1}s" class="mn-n${n === 5 ? ' mn-5' : ''}">${n}</text>`).join('')}</g>`;
  const freccia = (d, id) => `<defs><marker id="f${id}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.600" markerHeight="3.600" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${R}"/></marker></defs><path d="${d}" stroke="${R}" stroke-width="6" fill="none" stroke-linecap="round" marker-end="url(#f${id})"/>`;
  const raggi = (x, y, a) => `<g class="mn-r" transform="translate(${x} ${y}) rotate(${a})" stroke="${R}" stroke-width="5" stroke-linecap="round"><path d="M-26-4l-13-5M-19-20l-9-11M19-20l9-11M26-4l13-5"/></g>`;
  const quadro = (nome, dentro, num = conta) => `<svg class="mn" viewBox="0 0 360 240" role="img" aria-label="${nome}"><rect width="360" height="240" rx="18" fill="#e6f0f7"/>${dentro}${num}</svg>`;
  const viso = (x, y, r, giu, sp) => `<g transform="translate(${x} ${y}) rotate(${giu})${sp ? ' scale(1 -1)' : ''}"><circle r="${r}" fill="${P}"/><path d="M${r - 2}-3q8 4 0 8z" fill="${P2}"/><path d="M${r * .52}-7q4-4 8 0" stroke="#17324d" stroke-width="2.600" fill="none" stroke-linecap="round"/><ellipse cx="${r * .72}" cy="${r * .48}" rx="4" ry="5" fill="#8c3b2e"/><ellipse cx="${-r * .12}" cy="3" rx="5" ry="7" fill="${P2}"/><path d="M${r * .45}${-r * .88}A${r} ${r} 0 0 0 ${-r * .93} ${r * .3}Q${-r * .5} ${-r * .55} ${r * .45} ${-r * .88}z" fill="${C}"/></g>`;
  const grande = (x, y, r, g) => `<g transform="translate(${x} ${y}) rotate(${g})"><circle r="${r}" fill="${A}"/><path d="M${r - 2}-2q8 4 0 9z" fill="${A2}"/><path d="M${r * .5}-6h7" stroke="#17324d" stroke-width="3" stroke-linecap="round"/><path d="M${r * .55} ${r * .5}h7" stroke="#17324d" stroke-width="2.600" stroke-linecap="round"/><path d="M${r * .62}${-r * .78}A${r} ${r} 0 1 0 ${-r * .55} ${r * .83}Q${-r * .15} ${r * .2} ${-r * .05} ${-r * .25}Q${r * .3} ${-r * .35} ${r * .62} ${-r * .78}z" fill="#4a3427"/></g>`;

  const schienaLattante = quadro('Lattante a pancia in giù sull’avambraccio, testa più in basso del corpo. Una mano sostiene la mandibola, il palmo dell’altra colpisce fra le scapole.', `
    <path d="M-20-10h52q14 60 0 160l-52 40z" fill="${M}"/>${L(6, 178, 236, 232, 66, J)}${L(236, 232, 240, 300, 56, J2)}
    <g transform="translate(182 112) rotate(20)">
      ${L(-86, -6, -122, 26, 19, P2)}${L(30, 0, 46, 46, 14, P2)}
      ${L(-168, 42, -84, 40, 38, M2)}${L(-84, 40, 34, 36, 28, A)}
      ${L(-78, 2, 24, 0, 56, T)}<path d="M-106 4a28 28 0 0 0 28 26h26q-6-30 2-58h-28a28 28 0 0 0-28 32z" fill="${T2}"/>
      ${L(-90, 12, -104, 62, 20, P)}${L(-104, 62, -92, 70, 13, P)}
      ${viso(82, 2, 32, 66)}
      ${S('M30 38Q46 42 56 37', 25, A)}${S('M54 40L68 31', 12, A)}
      ${L(24, 12, 34, 62, 15, P)}
      <circle cx="10" cy="-26" r="13" fill="none" stroke="${R}" stroke-width="3" stroke-dasharray="4 5"/>
      ${raggi(14, -34, 0)}
      <g class="mn-colpo"><g transform="translate(17 9)">${L(-104, -128, -32, -58, 36, M)}${L(-32, -58, -6, -42, 25, A)}<path d="M-14-58Q6-66 22-60L56-58q8 1 7 8q-1 6-8 6l-20 2q-6 12-24 12q-20 0-27-10z" fill="${A}"/><path d="M28-50h30" stroke="${A2}" stroke-width="2.500" stroke-linecap="round"/></g></g>
    </g>`);

  const pollice = m => `<g ${m ? 'transform="translate(360 0) scale(-1 1)"' : ''}>${S('M126 168Q140 150 170 135', 20, A)}<path d="M163 131q9-6 14 0q1 7-7 9z" fill="#f7dcc8"/></g>`;
  const manoDietro = m => `<g ${m ? 'transform="translate(360 0) scale(-1 1)"' : ''}>${L(60, 262, 96, 206, 46, M)}${L(98, 204, 114, 178, 32, A)}${S('M112 176Q112 150 124 124', 26, A)}${[112, 126, 140, 154].map(y => L(122, y, 146, y - 4, 13, A2)).join('')}</g>`;
  const torace = ritmo => `${ritmo ? '<rect x="40" y="14" width="280" height="240" rx="16" fill="#cfe0ec"/>' : `<path d="M-10 170Q60 150 180 166T370 170v90H-10z" fill="${J}"/>`}
    ${L(150, 98, 96, 70, 19, P2)}${L(210, 98, 264, 70, 19, P2)}${L(160, 190, 146, 236, 28, P2)}${L(200, 190, 214, 236, 28, P2)}
    ${manoDietro(0)}${manoDietro(1)}
    <path d="M136 96Q140 80 164 78h32q24 2 28 18q6 40-2 84q-4 22-42 22t-42-22q-8-44-2-84z" fill="${P}"/><path d="M139 178q41 14 82 0q-2 26-41 26t-41-26z" fill="${T}"/>
    <circle cx="180" cy="42" r="35" fill="${P}"/><path d="M146 36Q150 6 180 6t34 30Q198 18 180 19t-34 17z" fill="${C}"/>${ritmo ? '<path d="M162 44q6 5 12 0M186 44q6 5 12 0" stroke="#17324d" stroke-width="2.600" fill="none" stroke-linecap="round"/>' : '<circle cx="168" cy="44" r="3" fill="#17324d"/><circle cx="192" cy="44" r="3" fill="#17324d"/>'}<ellipse cx="180" cy="60" rx="5" ry="4" fill="#8c3b2e"/>
    <circle cx="156" cy="114" r="3.500" fill="${P2}"/><circle cx="204" cy="114" r="3.500" fill="${P2}"/><path d="M180 92v50" stroke="${P2}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 9"/><circle cx="180" cy="166" r="3" fill="${P2}"/>
    <circle class="${ritmo ? 'mn-ondar' : 'mn-onda'}" cx="180" cy="134" r="26" fill="none" stroke="${R}" stroke-width="4"/>
    <g class="${ritmo ? 'mn-polr' : 'mn-pol'}">${pollice(0)}${pollice(1)}</g>
    <g transform="translate(306 196)"><circle r="40" fill="#fff" stroke="#17324d" stroke-width="2.500"/><g class="${ritmo ? 'mn-secr' : 'mn-sec'}"><ellipse cy="10" rx="28" ry="17" fill="${P}" stroke="${P2}" stroke-width="2.500"/></g><g class="${ritmo ? 'mn-pigr' : 'mn-pig'}">${L(-6, -24, -5, -11, 9, A)}${L(6, -24, 5, -11, 9, A)}</g></g>`;
  const toraceLattante = quadro('Lattante sulla schiena, visto dall’alto. Le mani circondano il torace e i due pollici, affiancati, premono sulla metà inferiore dello sterno.', torace(0));

  const schienaBambino = quadro('Bambino piegato in avanti. Una mano sostiene il petto, il palmo dell’altra colpisce fra le scapole.', `
    ${L(82, 176, 44, 216, 44, J2)}${L(44, 218, 6, 222, 26, J2)}${L(84, 176, 138, 188, 44, J)}${L(138, 188, 140, 222, 32, J)}${L(140, 226, 160, 226, 18, '#17324d')}
    ${L(86, 160, 104, 88, 60, M)}
    ${L(196, 160, 186, 216, 22, J2)}${L(204, 160, 208, 216, 24, J)}${L(186, 226, 200, 226, 14, '#17324d')}${L(208, 226, 224, 226, 14, '#17324d')}
    ${S('M118 96Q150 150 200 158', 26, M2)}${S('M200 158Q232 162 250 146', 19, A2)}
    ${L(238, 128, 262, 176, 15, P2)}
    ${L(206, 146, 236, 112, 50, T)}${L(200, 156, 204, 152, 48, J)}
    ${viso(268, 106, 27, 62)}
    ${L(230, 124, 244, 178, 16, P)}
    ${grande(126, 34, 25, 16)}
    <circle cx="217" cy="99" r="12" fill="none" stroke="${R}" stroke-width="3" stroke-dasharray="4 5"/>${raggi(215, 97, -48)}
    <g class="mn-braccio">${S('M108 84L152 62', 28, M)}${S('M152 62L184 80', 22, A)}<path d="M176 68q14 0 26 9l24-4q8 0 8 6q-1 5-7 6l-13 6q-2 10-13 10q-18-3-28-17z" fill="${A}"/></g>`);

  const addomeBambino = quadro('Bambino visto di lato, l’adulto è dietro. Il pugno sta fra ombelico e sterno, l’altra mano lo copre e tira verso di sé e in alto.', `
    ${L(88, 180, 50, 218, 44, J2)}${L(50, 220, 12, 224, 26, J2)}${L(90, 182, 146, 192, 44, J)}${L(146, 192, 148, 222, 32, J)}${L(148, 226, 166, 226, 18, '#17324d')}
    ${L(94, 164, 122, 92, 60, M)}${grande(132, 40, 25, 8)}
    ${L(192, 172, 186, 216, 24, J2)}${L(198, 172, 202, 216, 25, J)}${L(186, 226, 200, 226, 14, '#17324d')}${L(202, 226, 220, 226, 14, '#17324d')}
    ${L(194, 158, 206, 106, 52, T)}${L(193, 176, 194, 173, 49, J)}
    ${viso(220, 58, 27, 14)}${L(208, 100, 244, 88, 15, P)}
    <g class="mn-tira"><rect x="221" y="112" width="24" height="25" rx="10" fill="${A2}"/>${S('M126 96Q146 134 192 134', 27, M)}${S('M192 134L220 128', 21, A)}<rect x="212" y="114" width="27" height="28" rx="11" fill="${A}"/><path d="M219 121h15M219 128h16M219 135h15" stroke="${A2}" stroke-width="2.500" stroke-linecap="round"/></g>
    ${freccia('M268 146Q272 120 254 108', 'a')}
    <g transform="translate(312 176)"><circle r="43" fill="#fff" stroke="#17324d" stroke-width="2.500"/><path d="M-22-34h44q4 34 0 66h-44q-4-32 0-66z" fill="${P}"/><path d="M0-32v26" stroke="${P2}" stroke-width="7" stroke-linecap="round"/><path d="M-20-2Q-8-14 0-6Q8-14 20-2" stroke="${P2}" stroke-width="2.500" fill="none"/><circle cy="26" r="3.500" fill="#8a5a3c"/><rect x="-11" y="0" width="22" height="17" rx="7" fill="${A}" stroke="${R}" stroke-width="3"/></g>`);

  const steso = (piccolo, chi) => { const k = piccolo ? 1 : 0;
    return `<rect y="196" width="360" height="44" fill="#cfe0ec"/>${k ? L(120, 180, 78, 184, 22, P2) : L(110, 178, 26, 184, 24, J2)}${k ? '' : L(26, 184, 20, 176, 15, '#17324d')}
    <g class="${chi === 'soffio' ? 'mn-gonfia' : ''}">${L(k ? 134 : 112, 172, k ? 212 : 214, 170, k ? 46 : 48, k ? T : P)}${k ? '' : L(108, 173, 124, 173, 47, J)}</g>${viso(k ? 252 : 256, 164, k ? 32 : 30, k ? -90 : -78, 1)}${L(k ? 200 : 200, 184, k ? 168 : 158, 194, 15, P2)}`; };
  const soffio = piccolo => quadro(piccolo ? 'Lattante steso sulla schiena, testa diritta. La bocca dell’adulto copre insieme bocca e naso.' : 'Bambino steso sulla schiena, testa un poco all’indietro. Il naso è chiuso con due dita, la bocca dell’adulto copre la bocca.', `
    ${steso(piccolo, 'soffio')}<g class="mn-china">${S('M336 30Q356 90 350 160', 58, M)}${L(276, 96, 322, 84, 24, A2)}${L(312, 82, 340, 84, 44, M)}${grande(piccolo ? 242 : 243, 109, 34, 100)}</g>${S('M356 128Q322 126 292 146', 20, A2)}${piccolo ? '' : S('M290 140Q276 128 262 133', 10, A2)}
    ${L(196, 246, 212, 196, 24, A)}${S('M208 194L221 166', 11, A)}${S('M218 196L230 172', 11, A)}
    <g class="mn-aria">${freccia('M170 138v-28', piccolo ? 's' : 't')}</g>`, `<g><circle cx="40" cy="42" r="28" fill="#17324d"/><text x="40" y="54" text-anchor="middle" font-size="36" fill="#fff" style="font-family:'Averia Serif Libre',Georgia,serif;font-weight:700" class="mn-k">5</text></g>`);
  const trenta = `<g><circle cx="40" cy="42" r="28" fill="#17324d"/><text x="40" y="53" text-anchor="middle" font-size="31" fill="#fff" style="font-family:'Averia Serif Libre',Georgia,serif;font-weight:700" class="mn-k">30</text></g>`;
  const massaggioLattante = quadro('Lattante sulla schiena, le mani circondano il torace e i due pollici premono sulla metà inferiore dello sterno, a ritmo veloce.', torace(1), trenta);
  const massaggioBambino = quadro('Bambino steso sulla schiena. Il palmo di una mano preme sulla metà inferiore dello sterno, braccio teso, a ritmo veloce.', `
    ${steso(0, '')}<g class="mn-preme">${L(190, -20, 186, 78, 40, M)}${L(186, 78, 184, 122, 26, A)}<path transform="translate(-6 0)" d="M176 124q14-12 28-2l-2 20q-4 8-14 8h-30q-8-2-6-9q1-5 8-5l10-1z" fill="${A}"/></g>${freccia('M246 72v34', 'm')}`, trenta);
  return { schienaLattante, toraceLattante, schienaBambino, addomeBambino, soffioLattante: soffio(1), soffioBambino: soffio(0), massaggioLattante, massaggioBambino };
})();
