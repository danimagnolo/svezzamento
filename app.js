'use strict';
{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const COL = { G: '#f2b02e', R: '#c2336b', V: '#6fa534', O: '#53307f', X: '#c4161c' };

/* Alimenti. si e no sono i disegni del taglio giusto e di quello da evitare, al l'allergene,
   e = da non proporre da solo, fr = frutta, l ed f = dove si trova nel libro. */
const CIBI = {
  polenta:    { n: 'Polenta', g: 'G', si: ['bast', '#f3b638'], t: 'Rassodata, a bastoncini lunghi come il tuo indice', d: ['Il bastoncino deve spuntare dal pugno, così si riesce a morderlo.', 'Morbida va bene con il cucchiaino.'] },
  fusilli:    { n: 'Fusilli', g: 'G', si: ['fus', '#eec263'], t: 'Al dente e interi', d: ['Scotti si rompono in mano.', 'L’elica si afferra bene e raccoglie il sugo.'] },
  riso:       { n: 'Riso', g: 'G', si: ['muc', '#f6efdc', '#fffdf6', '#e3d7b8'], t: 'Da risotto, ben morbido', d: ['Con il cucchiaino, con le mani o in polpette morbide.', 'Quello integrale è troppo duro finché non mastica bene.'] },
  pane:       { n: 'Pane', g: 'G', si: ['pane', '#d9984f', '#f5dcae'], t: 'Friabile, intero o a bastoncini', d: ['Se la mollica è gommosa, scaldalo finché torna croccante.', 'Provalo fra le dita, deve sbriciolarsi.'] },
  patata:     { n: 'Patata', g: 'G', si: ['bast', '#f4dc8f'], t: 'Lessa o al vapore, a bastoncini', d: ['Schiacciata con la forchetta va bene con il cucchiaino.', 'Al forno, togli le parti annerite.'] },
  lenticchie: { n: 'Lenticchie rosse', g: 'R', p: 'Legumi', si: ['muc', '#e8874a', '#d9602a', '#f4b07e'], t: 'Ben cotte, con le mani o con il cucchiaino', d: ['Cuocendo diventano una crema con i grumi, buona per cominciare con i legumi.'] },
  ceci:       { n: 'Ceci', g: 'R', p: 'Legumi', si: ['muc', '#e3bd75', '#cf9f4c', '#f3dba6'], no: ['int', '#e0b25f'], nt: 'Interi', t: 'Senza buccia e schiacciati', d: ['Interi sono tondi e scivolosi.', 'All’inizio ne basta una decina.'] },
  pesce:      { n: 'Pesce', g: 'R', p: 'Pesce', al: 'Pesce', si: ['sca', '#f7ece4', '#f0c9b4'], t: 'Ben cotto, a scaglie e senza lische', d: ['Separa le scaglie con le dita e controllale una per una.', 'Scegli più spesso pesci piccoli, come quelli azzurri.'] },
  uovo:       { n: 'Uovo', g: 'R', p: 'Uova', al: 'Uovo', si: ['bast', '#ffd75e'], t: 'Ben cotto, per esempio frittata a strisce', d: ['Va bene anche sodo a fettine, sbriciolato o strapazzato.', 'Mai con il tuorlo liquido.'] },
  pollo:      { n: 'Pollo', g: 'R', p: 'Carne', si: ['str', '#e9c9a2'], t: 'Sfilacciato o tritato', d: ['Le fibre sono difficili finché mancano i molari.', 'Funziona anche in polpette, se restano morbide.'] },
  crescenza:  { n: 'Crescenza', g: 'R', p: 'Formaggi', al: 'Latte', si: ['pane', '#d9984f', '#fffdf4'], t: 'Spalmata sul pane o sciolta nel sugo', d: ['Contiene già sale, quindi non aggiungerne altro.'] },
  mozzarella: { n: 'Mozzarella', g: 'R', p: 'Formaggi', al: 'Latte', si: ['fet', '#fffdf6'], no: ['fil', '#fbf0cf'], nt: 'Calda e filante', t: 'Fredda, a fettine o sminuzzata', d: ['Scaldata diventa gommosa e può chiudere la gola.', 'Vale anche per la pizza.'] },
  zucchina:   { n: 'Zucchina', g: 'V', si: ['bastv', '#dde9a8', '#4f8a2a'], t: 'Cotta, a bastoncini', d: ['Cruda è sicura soltanto a strisce sottili, fatte con il pelapatate.'] },
  broccolo:   { n: 'Broccolo', g: 'V', si: ['cim', '#5f9a35', '#b9d68a'], t: 'Cotto e intero, con il gambo come manico', d: ['Il gambo deve schiacciarsi. Se è duro, taglialo in quattro.'] },
  carota:     { n: 'Carota', g: 'V', si: ['bast', '#ef8a35'], no: ['ton', '#ef8a35', '#f7b06e'], nt: 'A rondelle', t: 'Cotta, per il lungo, in quattro o più parti', d: ['Cruda va data solo grattugiata molto fine.'] },
  zucca:      { n: 'Zucca', g: 'V', si: ['bast', '#f0a03c'], t: 'Al vapore o al forno, a bastoncini', d: ['È molto tenera, quindi taglia pezzi un po’ più larghi.', 'Ottima anche nel sugo della pasta.'] },
  pomodorini: { n: 'Pomodorini', g: 'V', si: ['spi', '#d8402f', '#f08a72'], no: ['int', '#d8402f'], nt: 'Interi, a metà o a rondelle', t: 'Per il lungo, in quattro o più pezzi', d: ['Buccia e semi possono restare.'] },
  banana:     { n: 'Banana', g: 'V', si: ['bast', '#fbeebc'], no: ['ton', '#fbeebc', '#e9d288'], nt: 'A rondelle o intera', t: 'Per il lungo, in quattro bastoncini', d: ['Per un inizio morbido, schiacciala con la forchetta.'] },
  mela:       { n: 'Mela', g: 'V', si: ['str', '#f6e7b0'], no: ['spi', '#f6e7b0', '#c8453a'], nt: 'A spicchi crudi', t: 'Grattugiata, cotta o a strisce sottilissime', d: ['Cruda resta dura anche quando è matura.', 'Le strisce vanno tenute a uno o due millimetri.'] },
  fragole:    { n: 'Fragole', g: 'V', si: ['spi', '#d93a45', '#f3a3a0'], no: ['ton', '#d93a45', '#f6b7b2'], nt: 'A rondelle', t: 'Per il lungo, a pezzi allungati', d: ['Vale per tutti i frutti piccoli e tondi.'] },
  uva:        { n: 'Uva', g: 'V', si: ['spi', '#a9c95a', '#dcebaf'], no: ['int', '#9cc04a'], nt: 'Un acino intero', t: 'In quattro parti e senza semi', d: ['È fra gli alimenti più rischiosi.', 'Interi solo quando ci sono tutti i denti da latte e capisce che deve masticare.'] },
  avocado:    { n: 'Avocado', g: 'V', si: ['fet', '#cfe08a'], t: 'Maturo, a fettine grandi', d: ['Se si schiaccia fra le dita, è pronto.'] },
  olio:       { n: 'Olio extravergine', g: 'O', si: ['goc', '#c9b83a'], t: 'Un cucchiaino su tutto, a crudo', d: ['A questa età i grassi buoni servono più che a un adulto.'] },
  mandorle:   { n: 'Mandorle', g: 'O', al: 'Frutta a guscio', si: ['muc', '#d9b48a', '#c3966a', '#efd6b8'], no: ['int', '#b77f4d'], nt: 'Intere', t: 'In polvere, oppure in crema spalmata sottile', d: ['La crema non va data a cucchiaiate, perché si incolla al palato.'] },
  miele:      { n: 'Miele', g: 'X', no: ['goc', '#e39a1f'], nt: 'No', t: 'No fino a 12 mesi', d: ['Può contenere spore di botulino.', 'Vale anche per una punta sul ciuccio.'] },
  popcorn:    { n: 'Popcorn', g: 'X', no: ['int', '#f7ecc8'], nt: 'No', t: 'No, finché non ci sono tutti i denti da latte', d: ['Il cuore è duro e tondo, e le gengive non lo spezzano.'] },
  wurstel:    { n: 'Würstel', g: 'X', no: ['ton', '#d9826a', '#eda995'], nt: 'A rondelle', t: 'Meglio di no', d: ['È cilindrico, scivoloso e gommoso, fra i più pericolosi.', 'Contiene anche molto sale.'] },
  funghi:     { n: 'Funghi', g: 'X', no: ['cim', '#c9b296', '#eee3d2'], nt: 'No', t: 'No fino a 12 anni', d: ['È l’indicazione del ministero della Salute italiano, per quelli raccolti e per quelli coltivati.'] },
  spaghetti:  { n: 'Spaghetti', g: 'G', al: 'Grano', si: ['str', '#eec263'], t: 'Al dente e interi', d: ['Si afferrano a manciate, quindi prepara il bavaglino.', 'Le tagliatelle scivolano meno e tengono meglio il sugo.'], l: 'spaghetti' },
  couscous:   { n: 'Couscous', g: 'G', al: 'Grano', si: ['muc', '#f0d28a', '#fbe9bb', '#d9b25c'], t: 'Morbido, con le mani o con il cucchiaino', d: ['All’inizio lascialo più umido.', 'Con quello che avanza si fanno polpette morbide.'], l: 'couscous' },
  miglio:     { n: 'Miglio e quinoa', g: 'G', si: ['muc', '#f4d978', '#fff1b8', '#dcae3c'], t: 'Ben cotti, meglio in un tortino morbido', d: ['Scegli il miglio decorticato, che ha i chicchi più teneri.', 'Servono a cambiare cereale, senza tornare sempre al grano.'], f: /^cereali: grano|^chicchi e affini/ },
  porridge:   { n: 'Fiocchi d’avena', g: 'G', si: ['muc', '#ead9b8', '#fbf3e0', '#cbb387'], t: 'Cotti qualche minuto, come porridge', d: ['Vanno bene con la frutta oppure salati, con le verdure.', 'Buoni anche a colazione o a merenda.'], l: 'fiocchi di cereali' },
  piadina:    { n: 'Piadina', g: 'G', al: 'Grano', si: ['fet', '#f1dcae'], t: 'A strisce, tagliate con le forbici', d: ['Le strisce si tengono con una mano sola.', 'Puoi spalmarci sopra una crema di legumi.'], l: 'piadina' },
  spaetzle:   { n: 'Gnocchetti spätzle', g: 'G', al: ['Grano', 'Uovo'], si: ['bast', '#f2d98c'], no: ['int', '#f0e2b8'], nt: 'Gnocchi tondi', t: 'Stretti e allungati', d: ['Gli gnocchi classici sono tondi e, con il formaggio, diventano collosi.'], l: 'gnocchi' },
  patatadolce:{ n: 'Patata dolce', g: 'G', si: ['bast', '#e98a4b'], t: 'Lessa, oppure al forno a bastoncini', d: ['È un po’ più soda della patata comune, quindi provala fra le dita.', 'Schiacciata tiene insieme le polpettine.'], l: 'patata americana' },
  fagioli:    { n: 'Fagioli', g: 'R', p: 'Legumi', si: ['muc', '#b9694a', '#8f4a31', '#dca085'], no: ['int', '#a9553a'], nt: 'Interi', t: 'Senza buccia o schiacciati', d: ['Interi sono tondi e scivolosi.', 'Con il passaverdure diventano una crema per la pasta o per il pane.'], l: 'fagioli borlotti' },
  piselli:    { n: 'Piselli', g: 'R', p: 'Legumi', si: ['muc', '#8dbb4a', '#6fa02f', '#bfe08a'], t: 'Passati, poi interi intorno ai 12 mesi', d: ['Interi vanno bene quando li prende con due dita e li mastica.', 'Se li ritrovi interi nel pannolino, è ancora presto.'], l: 'piselli' },
  tofu:       { n: 'Tofu', g: 'R', p: 'Legumi', al: 'Soia', si: ['fet', '#fbf6e8'], t: 'Al naturale, a listarelle o sbriciolato', d: ['Sceglilo senza sale e senza insaporenti.', 'Quello vellutato è già pronto come sugo.'], l: 'tofu' },
  manzo:      { n: 'Carne rossa', g: 'R', p: 'Carne', si: ['muc', '#9c5140', '#7c3a2c', '#c98570'], no: ['ton', '#a65a48', '#c98672'], nt: 'A bocconi', t: 'Macinata, come nel ragù, o sfilacciata', d: ['Le polpette vanno tenute morbide, con verdure o patata nell’impasto.', 'Se le fai tonde, poi tagliale a pezzetti.'], l: 'carne rossa' },
  parmigiano: { n: 'Parmigiano', g: 'R', p: 'Formaggi', al: 'Latte', si: ['sca', '#f6e3a6', '#d9b45a'], t: 'In scaglie o grattugiato', d: ['Si scioglie in bocca.', 'Anche quello grattugiato sulla pasta conta come formaggio della settimana.'], l: 'parmigiano' },
  gamberi:    { n: 'Gamberi', g: 'R', p: 'Pesce', al: 'Crostacei', e: 1, si: ['str', '#f0a58c'], no: ['ton', '#f0a58c', '#fbd9cc'], nt: 'Interi', t: 'Ben cotti, a listarelle sottili', d: ['Sgusciali e puliscili bene.', 'Sminuzzati finiscono comodamente nel sugo.'], l: 'crostacei' },
  pomodoro:   { n: 'Pomodoro', g: 'V', si: ['fet', '#e4543f'], t: 'Ben maturo, a fettine', d: ['Togli il picciolo, che resta duro.', 'La buccia può restare. Si impara presto a sputarla.'], l: 'pomodoro' },
  peperone:   { n: 'Peperone', g: 'V', si: ['str', '#e0452f'], no: ['fet', '#e9a23a'], nt: 'Crudo', t: 'Cotto, a striscioline', d: ['Crudo aspetta i molari.', 'La pelle si stacca spesso da sola durante la cottura.'], l: 'peperone' },
  melanzana:  { n: 'Melanzana', g: 'V', si: ['fet', '#cdb98e'], t: 'Cotta e morbida, a fettine', d: ['Alla griglia può restare asciutta e fibrosa, quindi controllala.', 'Va bene anche nel sugo della pasta.'], l: 'melanzana' },
  fagiolini:  { n: 'Fagiolini', g: 'V', si: ['str', '#5f9a35'], t: 'Lessati e interi', d: ['Togli le punte e, se c’è, il filo.', 'Le taccole invece vanno aperte e svuotate dei semi.'], l: 'fagiolini' },
  cavolfiore: { n: 'Cavolfiore', g: 'V', si: ['cim', '#f7f0da', '#dfe6b4'], t: 'Cotto e intero, con il gambo come manico', d: ['Il gambo deve schiacciarsi. Se è duro, taglialo in quattro.'], l: 'cavolfiore' },
  spinaci:    { n: 'Spinaci e bietole', g: 'V', si: ['muc', '#4f8a2a', '#3b6d1d', '#7fb552'], t: 'Cotti, a mucchietti sul ripiano', d: ['Elimina le coste che restano dure.', 'Si possono unire al sugo.'], l: 'spinaci' },
  barbabietola:{ n: 'Barbabietola', g: 'V', si: ['bast', '#a8325f'], t: 'Cotta, a bastoncini', d: ['Macchia, quindi scegli un bavaglino vecchio.', 'Frullata colora di rosa creme e pancake.'], l: 'barbabietola' },
  finocchio:  { n: 'Finocchio', g: 'V', si: ['fet', '#eef2d2'], no: ['spi', '#f3f6e2', '#d9e4b0'], nt: 'Crudo a spicchi', t: 'Ben cotto, a fettine', d: ['Crudo si può solo succhiare, in listarelle di un millimetro.'], l: 'finocchio' },
  asparagi:   { n: 'Asparagi', g: 'V', si: ['str', '#7da843'], t: 'Cotti, solo le punte tenere', d: ['Taglia via la parte bassa, dura e fibrosa.'], l: 'asparago' },
  cetriolo:   { n: 'Cetriolo', g: 'V', e: 1, si: ['str', '#cfe3a4'], no: ['ton', '#5f9a35', '#dcecb8'], nt: 'A rondelle', t: 'Senza buccia, a strisce fatte con il pelapatate', d: ['Il cuore con i semi è tenero e si può dare a bastoncini.'], l: 'cetriolo' },
  olive:      { n: 'Olive', g: 'V', e: 1, si: ['muc', '#8b8a3a', '#6c6b24', '#b5b45f'], no: ['int', '#7d7c30'], nt: 'Intere', t: 'Senza nocciolo e sbriciolate', d: ['Intere sono fra gli alimenti più pericolosi.', 'Sciacquale, così perdono un po’ di sale.'], l: 'oliva' },
  pera:       { n: 'Pera', g: 'V', fr: 1, si: ['bast', '#f4ecc0'], t: 'Molto matura, a bastoncini', d: ['Deve spappolarsi fra le dita.', 'Se è soda e asciutta, trattala come la mela.'], l: 'pera' },
  pesca:      { n: 'Pesca', g: 'V', fr: 1, si: ['fet', '#f6b465'], t: 'Matura, a fette spesse come un dito', d: ['È viscida. Qualche tacca con il coltello aiuta la presa.'], l: 'pesca' },
  albicocca:  { n: 'Albicocca', g: 'V', fr: 1, si: ['fet', '#f3a044'], t: 'Matura, a fettine e senza nocciolo', d: ['La buccia vellutata può dare fastidio, quindi di solito si toglie.'], l: 'albicocca' },
  prugna:     { n: 'Prugna', g: 'V', fr: 1, si: ['spi', '#7a3a78', '#e0a24e'], t: 'Matura, in quattro o sei parti', d: ['Togli il nocciolo e controlla che la buccia non sia spessa.'], l: 'prugna' },
  kiwi:       { n: 'Kiwi', g: 'V', fr: 1, si: ['fet', '#a9c94f'], t: 'Per il lungo, a fettine', d: ['Se il centro bianco è duro, toglilo.'], l: 'kiwi' },
  ciliegie:   { n: 'Ciliegie', g: 'V', fr: 1, si: ['spi', '#a81f3d', '#d96a7e'], no: ['int', '#a81f3d'], nt: 'Intere', t: 'Senza nocciolo, in quattro o più parti', d: ['Oppure stacca la polpa a nastro, seguendo il nocciolo con la lama.'], l: 'ciliegia' },
  mirtilli:   { n: 'Mirtilli e lamponi', g: 'V', fr: 1, si: ['spi', '#4b5a9c', '#9aa6d6'], no: ['int', '#4b5a9c'], nt: 'Interi', t: 'Per il lungo, in quattro parti', d: ['Diventano comodi quando sa prendere con due dita.'], l: 'mirtilli' },
  melone:     { n: 'Melone e anguria', g: 'V', fr: 1, si: ['fet', '#f7a65e'], t: 'Maturi, a fette sottili e senza semi', d: ['Scarta la polpa dura vicino alla buccia.', 'Togli la fetta prima che arrivi a rosicchiare la buccia.'], l: 'melone' },
  mango:      { n: 'Mango', g: 'V', fr: 1, si: ['bast', '#f6b23c'], t: 'Maturo, a bastoncini', d: ['Incidi le due metà a griglia e rovesciale, i pezzi si staccano da soli.'], l: 'mango' },
  arancia:    { n: 'Arancia e mandarino', g: 'V', fr: 1, si: ['spi', '#f08a24', '#fbc27a'], t: 'Sbucciati e senza semi, tagliati attraverso gli spicchi', d: ['Così le pellicine restano incise.', 'Va bene anche una rondella grande, da tenere con due mani.'], l: 'arancia' },
  arachidi:   { n: 'Crema di arachidi', g: 'O', al: 'Arachidi', si: ['pane', '#d9984f', '#c58a4c'], no: ['int', '#c49a63'], nt: 'Arachidi intere', t: 'Un velo sul pane, o sciolta nello yogurt', d: ['Mai a cucchiaiate, perché si incolla al palato.', 'Sceglila di sole arachidi, senza zucchero e senza sale.'], l: 'arachidi' },
  noci:       { n: 'Noci', g: 'O', al: 'Frutta a guscio', si: ['muc', '#b98a5e', '#96683e', '#dcb893'], no: ['int', '#a9794c'], nt: 'Intere', t: 'Macinate nel mortaio, anche nel pesto', d: ['A pezzi grossi solo quando ci sono i molari.'], l: 'noci' },
  sesamo:     { n: 'Tahin, crema di sesamo', g: 'O', al: 'Sesamo', si: ['pane', '#d9984f', '#ead8b4'], t: 'Spalmata sottile o nella crema di ceci', d: ['I semi interi non si masticano senza molari.'], l: 'semi oleaginosi' },
  caramelle:  { n: 'Caramelle', g: 'X', no: ['int', '#e0567f'], nt: 'No', t: 'No, né dure né gommose', d: ['Tonde e scivolose, finiscono facilmente in gola.', 'Il rischio cresce alle feste, quando ci si distrae.'], l: 'caramelle' }
};
for (const [k, a] of Object.entries({ fusilli: 'Grano', pane: 'Grano' })) CIBI[k].al = a;
const ALL = ['Grano', 'Latte', 'Uovo', 'Pesce', 'Frutta a guscio', 'Arachidi', 'Soia', 'Crostacei', 'Sesamo'];
const alDi = c => [CIBI[c]?.al || []].flat(), nome = c => CIBI[c]?.n || c.replace(/^\+/, '');
const FACCE = { t: 'Ha toccato', a: 'Ha assaggiato', m: 'Ha mangiato', n: 'Non aveva voglia' };
const SETT = [['Legumi', 5, '4 o 5 volte'], ['Pesce', 4, '3 o 4 volte'], ['Carne', 3, 'al massimo 3'], ['Formaggi', 2, '2 volte'], ['Uova', 1, '1 volta']];
const GUIDA_BASE = ['polenta', 'lenticchie', 'zucchina', 'olio'];
const GUIDA = {
  piatto: ['Il piatto a colpo d’occhio', 'Metà, un quarto, un quarto', ['Metà piatto per cereali o patate, che danno energia.', 'Un quarto per le proteine e un quarto per verdura e frutta.', 'I grassi buoni al centro, senza paura di un cucchiaino d’olio in più.', 'Non si pesa niente. All’inizio un fusillo è già un pranzo.']],
  dita: ['La prova delle dita', 'Per capire se un cibo è abbastanza morbido', ['Schiaccia il pezzo fra pollice e indice.', 'Se si spappola, le gengive ce la fanno.', 'Se si spezza in due, è ancora troppo duro. Cuocilo di più o cambialo.']],
  conato: ['Conato o soffocamento?', 'La differenza da imparare subito', null],
  latte: ['Il latte resta', 'I cibi si aggiungono, non lo sostituiscono', ['Continua a richiesta, anche prima dei pasti.', 'A dodici mesi può coprire ancora circa metà di ciò che serve.', 'Quello di mucca non lo sostituisce prima dell’anno. Nelle ricette va bene, in piccole quantità.']],
  sedia: ['Come sedersi', 'Schiena dritta, piedi appoggiati', ['Schienale dritto, mai reclinato.', 'Piedi appoggiati e ripiano all’altezza dei gomiti.', 'Niente schermi e niente bocconi a sorpresa.', 'Un adulto sempre accanto, per tutto il pasto.']],
  allergeni: ['I cibi che danno allergia', 'Presto, uno nuovo alla volta', ['Rimandarli non protegge. Si possono proporre dall’inizio dello svezzamento.', 'Uno nuovo per volta, così sai a che cosa attribuire una reazione.', 'Se compaiono macchie, gonfiore intorno alla bocca o vomito, chiama il pediatra. Se fatica a respirare, chiama il 144.', 'Con eczema importante o allergie già note, parlane prima con il pediatra.']],
  no: ['I pochi no', 'Miele, funghi, zucchero, sale', ['Miele, nemmeno un poco, fino a 12 mesi.', 'Zucchero aggiunto, fino a 2 anni.', 'Sale, da evitare o ridurre per tutta la famiglia. Lo aggiungi poi nel tuo piatto.', 'Funghi, fino a 12 anni.', 'Vino e alcol in cucina, perché non evaporano del tutto.']]
};



/* Il libro arriva dallo spazio privato. Qui ci sono solo i modi per trovarne le pagine. */
let LIB = { cap: [], foto: [], pronto: false }; const PAC = [], URLF = {};
const nudo = h => (h || '').replace(/^• ?/, '').replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n));
const foto = i => { const f = LIB.foto[i]; if (!f || !PAC[f[0]]) return ''; return URLF[i] ||= URL.createObjectURL(PAC[f[0]].slice(f[1], f[1] + f[2], 'image/webp')); };
const img = (i, att = '') => { const f = LIB.foto[i], u = foto(i); return f ? `<img ${att} data-foto="${i}" width="${f[3]}" height="${f[4]}" ${u ? `src="${u}"` : ''}>` : ''; };
const cerca1 = re => { for (let c = 0; c < LIB.cap.length; c++) { const b = LIB.cap[c].b.findIndex(x => /[ts]/.test(x.k) && re.test(nudo(x.h))); if (b >= 0) return [c, b]; } return null; };
const cercaP = re => { for (let c = 0; c < LIB.cap.length; c++) { const b = LIB.cap[c].b.findIndex(x => typeof x.h === 'string' && re.test(nudo(x.h))); if (b >= 0) return [c, b]; } return null; };
const ATL = () => LIB.cap.findIndex(c => /atlante/i.test(c.t));
const voce = n => { const c = ATL(), b = LIB.cap[c]?.b.findIndex(x => String(x.h).includes(`data-n="${n}"`)); return b >= 0 ? [c, b] : null; };
const NOMI = { lenticchie: 'lenticchie rosse', pollo: 'carne bianca', pomodorini: 'pomodoro datterino', popcorn: 'pop-corn', wurstel: 'würstel' };
const TIT = { olio: /grassi smart/i, miele: /pochi «?no/i, piatto: /il piatto dello svezzamento/i, dita: /consistenza degli alimenti/i, conato: /riflesso faringeo/i, latte: /proseguire con il latte/i, sedia: /^dove$/i, allergeni: /allergizzanti/i, no: /pochi «?no/i, segnali: /genitori osservatori/i };
const PAR = { miele: /^Miele:/ };
const dove = id => { const p = PAR[id] || CIBI[id]?.f; return p && cercaP(p) || (TIT[id] ? cerca1(TIT[id]) : voce(CIBI[id]?.l || NOMI[id] || id)); };
const pag = d => `#pagina-${d[0]}-${d[1]}`;

/* Giorni e pasti. Ogni pasto si chiama 2026-12-25-pranzo. */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const oggi = () => iso(new Date()), meno = (g, n) => { const d = new Date(g + 'T12:00'); d.setDate(d.getDate() - n); return iso(d); };
const quando = g => { const o = oggi(); if (g === o) return 'Oggi'; if (g === meno(o, 1)) return 'Ieri'; const d = new Date(g + 'T12:00'); return cap(d.toLocaleDateString('it', { weekday: 'long', day: 'numeric', month: 'long', ...(g.slice(0, 4) === o.slice(0, 4) ? {} : { year: 'numeric' }) })); };
const VOCI = () => Dati.tutti('voci').map(([id, v]) => ({ id, d: id.slice(0, 10), p: id.slice(11), ...v })).sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : a.p === 'cena' ? -1 : 1);
const bimbo = () => Dati.prendi('base', 'bimbo') || {}, g = (o, a) => bimbo().f ? a : o;
const mesi = () => { const n = bimbo().nato; if (!n) return null; const a = new Date(n + 'T12:00'), b = new Date(); return (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() - (b.getDate() < a.getDate() ? 1 : 0); };
const iniziato = () => !!Dati.prendi('base', 'inizio');
const fase = m => m === null || m < 9 ? 'afferra con tutta la mano' : m < 12 ? 'prende i pezzetti con due dita' : 'impara a usare il cucchiaino';
const eta = () => { const m = mesi(); if (m === null) return ''; if (m < 0) return 'deve ancora nascere'; if (m < 24) return m === 1 ? '1 mese' : `${m} mesi`; return `${Math.floor(m / 12)} anni`; };

/* Preferenze di questo solo dispositivo */
const K = 'svezzamento-vista'; let S = { pasto: new Date().getHours() < 15 ? 'pranzo' : 'cena', cat: '', lib: 'cap', car: 1 };
try { const { car, lib } = JSON.parse(localStorage.getItem(K) || '{}'); if (car >= 0) S.car = car; if (lib) S.lib = lib; } catch { /* memoria non disponibile */ }
const salva = () => { try { localStorage.setItem(K, JSON.stringify({ car: S.car, lib: S.lib })); } catch { /* memoria non disponibile */ } };

/* Proposta di un pasto: la proteina più indietro nella settimana, un cereale e una verdura che mancano da qualche giorno,
   al massimo un allergene mai provato per volta. */
const caso0 = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
const settimana = (d, senza) => { const da = meno(d, 7), n = {}; for (const v of VOCI()) if (v.d > da && v.d <= d && v.id !== senza && v.f !== 'n') for (const p of new Set(v.c.map(c => CIBI[c]?.p).filter(Boolean))) n[p] = (n[p] || 0) + 1; return n; };
const provati = () => new Set(VOCI().filter(v => v.f === 'a' || v.f === 'm').flatMap(v => v.c.flatMap(alDi)));
function proponi(id, giro) {
  const d = id.slice(0, 10), p = id.slice(11), r = caso0(id + giro), V = VOCI().filter(v => v.id !== id && v.d <= d), n = settimana(d, id), gia = provati(), nuovi = c => alDi(c).filter(a => !gia.has(a)).length;
  const uso = {}; V.forEach((v, i) => v.c.forEach(c => { uso[c] ??= i; })); if (p === 'cena') pasto(d + '-pranzo').forEach(c => { uso[c] = 0; });
  const altra = p === 'cena' ? CIBI[pasto(d + '-pranzo')[1]]?.p : '';
  const cat = SETT.map(([k, t], i) => ({ k, s: (t - (n[k] || 0)) / t + caso0(d + p + k)() * .5 - (k === altra ? 3 : 0) - ((n[k] || 0) >= t ? 2 : 0) })).sort((a, b) => b.s - a.s)[giro % 5].k;
  const scegli = L => L.map(c => ({ c, s: Math.min(uso[c] ?? 9, 9) / 3 + r() * 1.6 })).sort((a, b) => b.s - a.s)[0].c;
  const tutti = t => Object.keys(CIBI).filter(c => CIBI[c].g === t && !CIBI[c].e && !CIBI[c].fr);
  let R = tutti('R').filter(c => CIBI[c].p === cat); if (R.some(c => nuovi(c) < 2)) R = R.filter(c => nuovi(c) < 2); const pr = scegli(R);
  let G = tutti('G').filter(c => nuovi(c) < 2); if (nuovi(pr)) G = G.filter(c => !nuovi(c));
  return [scegli(G), pr, scegli(tutti('V')), 'olio'];
}
const idP = (p = S.pasto) => oggi() + '-' + p;
function pasto(id = idP()) { const v = Dati.prendi('piatti', id); if (v?.c?.length === 4 && v.c.every(c => CIBI[c])) return v.c; return proponi(id, 0); }

/* Disegni. Ogni taglio sta in un quadrato da -50 a 50. */
const caso = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const omb = (d, t = '') => `<g fill="#17324d" opacity=".13" transform="translate(2 4)">${d.replace(/ (fill|stroke)="[^"]*"/g, '')}</g>${d}${t}`;
const rett = (x, y, a, l, w, c) => `<rect x="${x - w / 2}" y="${y - l / 2}" width="${w}" height="${l}" rx="${w * .3}" transform="rotate(${a} ${x} ${y})" fill="${c}"/>`;
const T = {
  bast: c => omb([[-24, 2, -10], [2, -4, 5], [27, 3, 14]].map(([x, y, a]) => rett(x, y, a, 74, 18, c)).join(''), [[-24, 2, -10], [2, -4, 5], [27, 3, 14]].map(([x, y, a]) => `<path d="M${x - 4} ${y - 25}v46" transform="rotate(${a} ${x} ${y})" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>`).join('')),
  bastv: (c, b) => omb([[-24, 2, -10], [2, -4, 5], [27, 3, 14]].map(([x, y, a]) => rett(x, y, a, 70, 18, c)).join(''), [[-24, 2, -10], [2, -4, 5], [27, 3, 14]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} ${y})"><path d="M${x - 9} ${y - 28}q0-7 6-7h1v70h-1q-6 0-6-7z" fill="${b}"/><path d="M${x + 3} ${y - 24}v46" stroke="#b3c96c" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round"/></g>`).join('')),
  ton: (c, d) => omb([[-20, -14], [20, -8], [-2, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="${c}"/>`).join(''), [[-20, -14], [20, -8], [-2, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${d}"/><circle cx="${x}" cy="${y}" r="2.500" fill="${c}"/>`).join('')),
  int: c => omb([[-18, -12], [18, -10], [0, 20]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="19" fill="${c}"/>`).join(''), [[-18, -12], [18, -10], [0, 20]].map(([x, y]) => `<path d="M${x - 9} ${y - 5}q2-7 8-8" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/>`).join('')),
  spi: (c, d) => omb([[-22, -12, -20], [16, -20, 25], [-10, 24, 10], [26, 18, -15]].map(([x, y, a]) => `<path d="M${x - 24} ${y + 5}q24-28 48 0q-24 13-48 0z" transform="rotate(${a} ${x} ${y})" fill="${c}"/>`).join(''), [[-22, -12, -20], [16, -20, 25], [-10, 24, 10], [26, 18, -15]].map(([x, y, a]) => `<path d="M${x - 15} ${y + 5}q15-13 30 0q-15 7-30 0z" transform="rotate(${a} ${x} ${y})" fill="${d}"/>`).join('')),
  str: c => omb([-26, -12, 2, 16, 29].map((x, i) => `<path d="M${x} ${-32 + i % 2 * 5}q9 16 0 32t0 30" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`).join('').replace(/fill="none" /g, 'style="fill:none" ')).replace(/<g fill="#17324d"/, '<g stroke="#17324d" fill="#17324d"'),
  muc: (c, d, e) => { const r = caso(7), P = []; for (let k = 0; k < 900 && P.length < 34; k++) { const x = r() * 78 - 39, y = r() * 62 - 31; if ((x / 39) ** 2 + (y / 31) ** 2 < .86 && P.every(([a, b]) => (x - a) ** 2 + (y - b) ** 2 > 78)) P.push([x, y, r()]); } return omb(`<path d="M-44 4q-3-24 18-31q24-10 42 3q26 6 27 26q0 24-24 26q-12 5-24-1q-13 6-25 0q-13-6-14-23z" fill="${c}"/>`, P.map(([x, y, q]) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="3.600" transform="rotate(${Math.round(q * 170)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${q > .5 ? d : e}"/>`).join('')); },
  cim: (c, d) => omb(`<path d="M-7 4h14l5 36q-12 7-24 0z" fill="${d}"/><path d="M-36 0q-10-20 10-25q4-17 22-14q16-8 26 7q20 2 14 22q2 17-17 15q-13 11-26 2q-22 9-29-7z" fill="${c}"/>`, `<g fill="#fff" opacity=".28"><circle cx="-20" cy="-12" r="5"/><circle cx="-4" cy="-24" r="5"/><circle cx="14" cy="-16" r="5"/><circle cx="4" cy="-4" r="5"/><circle cx="24" cy="-2" r="4"/></g>`),
  fus: c => [[-24, -10, -15], [6, 12, 70], [22, -22, 30]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${omb([-22, -11, 0, 11, 22].map(k => `<ellipse cy="${k}" rx="12" ry="6" transform="rotate(-24 0 ${k})" fill="${c}"/>`).join(''), [-16, -5, 6, 17].map(k => `<path d="M-9 ${k + 4}L9 ${k - 4}" stroke="#c98f2c" stroke-width="2.200" stroke-linecap="round"/>`).join(''))}</g>`).join(''),
  sca: (c, d) => omb([[-20, -14, 10], [18, -18, -25], [-4, 12, 35], [27, 16, 5]].map(([x, y, a]) => `<path d="M${x - 20} ${y}q4-16 22-14q18 2 18 14q-6 13-22 12q-16-1-18-12z" transform="rotate(${a} ${x} ${y})" fill="${c}" stroke="${d}" stroke-width="2"/>`).join(''), [[-20, -14, 10], [18, -18, -25], [-4, 12, 35], [27, 16, 5]].map(([x, y, a]) => `<path d="M${x - 9} ${y - 6}q6 6 2 13M${x + 2} ${y - 7}q6 7 2 14" transform="rotate(${a} ${x} ${y})" fill="none" stroke="${d}" stroke-width="2" stroke-linecap="round"/>`).join('')),
  pane: (c, d) => omb(`<path d="M-34-8q-8-24 14-27h40q22 3 14 27v36q0 8-8 8h-52q-8 0-8-8z" fill="${c}"/>`, `<path d="M-27-8q-7-20 9-20h36q16 0 9 20v32q0 5-5 5h-44q-5 0-5-5z" fill="${d}"/><g fill="${c}" opacity=".4"><circle cx="-12" cy="-10" r="2.500"/><circle cx="8" cy="-16" r="2"/><circle cx="14" cy="6" r="2.500"/><circle cx="-8" cy="14" r="2"/><circle cx="2" cy="0" r="1.800"/></g>`),
  fet: c => omb([[-18, -8, -30], [6, 4, -10], [28, 0, 20]].map(([x, y, a]) => `<path d="M${x - 10} ${y - 32}q26 32 0 64q-16-32 0-64z" transform="rotate(${a} ${x} ${y})" fill="${c}" stroke="#17324d" stroke-opacity=".12"/>`).join('')),
  fil: c => omb(`<path d="M-40-20q40-22 80 0q-6 16-14 12q-3 26-9 26t-8-24q-4 38-10 38t-8-38q-4 20-9 20t-8-22q-10 4-14-12z" fill="${c}" stroke="#d9b45a" stroke-width="2"/>`),
  goc: c => omb(`<path d="M0-38q27 34 27 49a27 27 0 0 1-54 0q0-15 27-49z" fill="${c}"/>`, '<path d="M-14 13a14 14 0 0 0 11 14" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="5" stroke-linecap="round"/>')
};
const dis = v => T[v[0]](...v.slice(1));
const icona = c => { const b = CIBI[c]; return `<svg viewBox="-54 -54 108 108" aria-hidden="true">${dis(b.si || b.no)}</svg>`; };
const PLAST = { G: '#3f8fcb', R: '#3f8fcb', V: '#3f8fcb', O: '#3f8fcb', X: '#dfe6ec' };
const piattino = (v, col, segno) => `<svg viewBox="-80 -80 160 160" aria-hidden="true"><circle cx="3" cy="6" r="72" fill="#17324d" opacity=".15"/><circle r="72" fill="${col}"/><circle r="56" fill="#fff" opacity=".2"/><circle r="56" fill="none" stroke="#17324d" stroke-opacity=".15" stroke-width="2"/>${dis(v)}${segno === 'si' ? '<g transform="translate(50 50)"><circle r="21" fill="#fff"/><path d="M-10 1l7 8L10-8" fill="none" stroke="#2f8a3b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>' : segno === 'no' ? '<g transform="translate(50 50)"><circle r="21" fill="#fff"/><path d="M-8-8L8 8M8-8L-8 8" stroke="#c4161c" stroke-width="6" stroke-linecap="round"/></g>' : ''}</svg>`;
const arco = (r, a, b) => { const p = g => [r * Math.cos(g * Math.PI / 180), r * Math.sin(g * Math.PI / 180)].map(n => n.toFixed(1)).join(' '); return `M${p(a)}A${r} ${r} 0 ${+(b - a > 180)} 1 ${p(b)}`; };
const CUCC = '<g transform="translate(184 22) rotate(7) scale(1.080)"><path d="M-9-84q0-24 13-24t13 24q0 20-8 27l2 112q0 9-7 9t-7-9l2-112q-8-7-8-27z" fill="#17324d" opacity=".13" transform="translate(3 5)"/><path d="M-9-84q0-24 13-24t13 24q0 20-8 27h-10q-8-7-8-27z" fill="#fff" stroke="#17324d" stroke-opacity=".18" stroke-width="1.500"/><rect x="-4" y="-59" width="16" height="116" rx="8" fill="#ef7b45"/></g>';
const tavola = (archi, dentro, nome) => `<div class="tov tav"><svg viewBox="-190 -170 412 340" role="img" aria-label="${esc(nome)}"><g transform="translate(-6 0) scale(.95)"><ellipse cx="4" cy="10" rx="164" ry="163" fill="#17324d" opacity=".16"/><circle r="162" fill="#fff"/><circle r="131" fill="#f4f8fb" stroke="#dce7ef" stroke-width="1.500"/><g fill="none" stroke-width="17">${archi.map(([a, b, c]) => `<path d="${arco(147, a + 3.2, b - 3.2)}" stroke="${c}"/>`).join('')}</g>${dentro}</g>${CUCC}</svg></div>`;
const piatto = L => {
  const [a, b, c] = L, q = (id, x, y, s, r = 0) => `<g data-c="${id}"><circle cx="${x}" cy="${y}" r="${46 * s}" fill="transparent"/><g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${dis(CIBI[id].si)}</g></g>`;
  return tavola([[90, 270, COL.G], [270, 360, COL.R], [0, 90, COL.V]], q(a, -72, -46, .92, -6) + q(a, -70, 48, .92, 24) + q(b, 62, -58, .98) + q(c, 62, 62, .98, -14) + '<g data-c="' + L[3] + '"><circle cx="2" cy="5" r="25" fill="#17324d" opacity=".14"/><circle r="25" fill="#53307f"/><circle r="18.500" fill="' + CIBI[L[3]].si[1] + '"/><path d="M-10-6a12 12 0 0 1 11-6" stroke="#fff" stroke-opacity=".75" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>', 'Piatto con ' + L.map(x => CIBI[x].n).join(', '));
};
const faccia = k => {
  const s = 'stroke="#17324d" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"', o = '<circle cx="-9" cy="-4" r="2.700" fill="#17324d"/><circle cx="9" cy="-4" r="2.700" fill="#17324d"/>';
  const x = { t: `${o}<circle cy="9" r="4" ${s}/><path d="M-14-12q4-4 9-2M5-14q5-2 9 2" ${s}/>`, a: `<path d="M-13-5l7 2l-7 3M13-5l-7 2l7 3M-9 10q4.500-5 9 0t9 0" ${s}/><circle cx="16" cy="9" r="3.600" fill="#e4713a"/>`, m: `${o}<path d="M-10 6q10 13 20 0z" fill="#17324d"/><g fill="#e4713a"><circle cx="-17" cy="6" r="4.400"/><circle cx="-13" cy="13" r="3"/><circle cx="17" cy="4" r="3.400"/><circle cx="14" cy="13" r="4.600"/></g>`, n: `<path d="M-14-4q4 4 8 0M6-4q4 4 8 0M-6 11h12" ${s}/>` }[k];
  return `<svg viewBox="-34 -34 68 68" aria-hidden="true"><circle r="25" fill="#fff" stroke="#17324d" stroke-width="3"/><path d="M-3-25q2-7 8-5" ${s}/>${x}</svg>`;
};
const DITA = '<svg viewBox="0 0 44 44" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12q12-3 20 6M4 36q10 2 14-4q6-2 7-8"/><ellipse cx="29" cy="21" rx="8" ry="5" fill="#f3b638" stroke="none"/><path d="M38 12l3-3M40 21h3M38 30l3 3"/></svg>';
const banda = `<a class="dita" href="#guida-dita" style="text-decoration:none">${DITA}<span>Schiaccia ogni pezzo fra pollice e indice. Se non si spappola, cambialo.</span></a>`;
const XX = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="#c4161c" stroke-width="3.200" stroke-linecap="round"/></svg>';
const FR = '<svg viewBox="0 0 12 18" fill="none" stroke="#17324d" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 2l7 7-7 7"/></svg>';
const testa = `<div class="su"><a href="#oggi" data-in><svg viewBox="0 0 12 18" width="12" height="18" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2L3 9l7 7"/></svg>Indietro</a></div>`;
const cap = s => s[0].toUpperCase() + s.slice(1);


const ING = '<button class="ing" type="button" data-imp aria-label="Impostazioni"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/></svg></button>';
const senzaLibro = () => `<div class="car2"><p>${Dati.collegato() ? 'Sto scaricando il libro. Ci vuole un momento.' : 'Il libro intero, con le foto, sta nel tuo spazio privato. Collegalo una volta e resta qui, anche senza rete.'}</p>${Dati.collegato() ? '' : '<button class="b p" type="button" data-coll>Collega il libro</button>'}</div>`;

/* Schermate */
const V = {
  oggi() {
    const m = mesi(), e = eta();
    if (!iniziato()) {
      const C4 = [COL.G, COL.R, COL.V, COL.O], seg = Dati.prendi('base', 'segnali') || [], n = [0, 1, 2, 3].filter(i => seg[i]).length, SEGNALI = [`Sta sedut${g('o', 'a')} da sol${g('o', 'a')}, con poco appoggio`, 'Non spinge più fuori il cibo con la lingua', 'Afferra le cose e le porta alla bocca', 'Segue con gli occhi quello che mangi'];
      return `<header><h1 style="grid-column:1/-1">Quasi pronti</h1><div class="riga"><button class="eta" type="button" data-eta>${e ? cap(e) : 'Scrivi la data di nascita'}</button>${ING}</div></header>
      ${tavola([[270, 360], [0, 90], [90, 180], [180, 270]].map(([a, b], i) => [a, b, seg[i] ? C4[i] : '#dfe6ec']), `<text text-anchor="middle" y="4" font-size="62" font-weight="700" fill="#17324d" style="font-family:'Averia Serif Libre',Georgia,serif">${n} di 4</text><text text-anchor="middle" y="36" font-size="21" fill="#43596e">segnali</text>`, n + ' segnali su 4')}
      <section class="sg" style="padding-top:12px">${SEGNALI.map((s, i) => `<label style="--k:${C4[i]}"><input type="checkbox" data-seg="${i}" ${seg[i] ? 'checked' : ''}>${s}</label>`).join('')}</section>
      <section style="padding-top:14px;display:grid;gap:14px">${n === 4 ? `<p>Ci sono tutti.${m !== null && m >= 6 ? '' : ' Prima dei 6 mesi, senti il pediatra.'}</p><button class="b p" type="button" data-via>Prepara il primo pranzo</button>` : '<p class="muto">Di solito arrivano tutti intorno ai 6 mesi, qualche settimana prima o dopo. I dentini non contano.</p>'}${n < 4 && (m === null || m >= 5) ? '<button class="b" type="button" data-via>Abbiamo già iniziato</button>' : ''}</section>${rimando('segnali')}${piede()}`;
    }
    const id = idP(), L = pasto(id), v = Dati.prendi('voci', id), conta = settimana(oggi()), gia = provati(), corretto = v && (v.n || v.c.join() !== L.join());
    return `<header><h1 style="font-size:31px">${cap(S.pasto)} di oggi</h1><div class="sc" role="group" aria-label="Pasto">${['pranzo', 'cena'].map(p => `<button type="button" data-p="${p}" aria-pressed="${p === S.pasto}">${cap(p)}</button>`).join('')}</div><div class="riga"><button class="eta" type="button" data-eta>${e ? `${cap(e)}, ${fase(m)}` : 'Scrivi la data di nascita'}</button>${ING}</div></header>
    ${piatto(L)}
    <section style="padding-top:8px">${L.map(c => { const nu = alDi(c).filter(a => !gia.has(a)); return `<a class="r" href="#taglio-${c}">${icona(c)}<span><b>${CIBI[c].n}</b><span>${CIBI[c].t}</span>${nu.length ? `<span class="nuo">Allergene nuovo, ${nu.join(' e ').toLowerCase()}</span>` : ''}</span><i style="background:${COL[CIBI[c].g]}"></i></a>`; }).join('')}</section>
    <section style="padding-top:12px;display:grid;gap:12px">${banda}<button class="b" type="button" data-altro>Proponi ${S.pasto === 'cena' ? 'un’altra cena' : 'un altro pranzo'}</button><p class="muto">Per cambiare un solo alimento, cercalo qui sotto e mettilo nel piatto.</p></section>
    <section style="padding-top:26px"><h2>${v ? 'Segnato nel diario' : S.pasto === 'cena' ? 'Com’è andata la cena?' : 'Com’è andato il pranzo?'}</h2><div class="f">${Object.entries(FACCE).map(([k, t]) => `<button type="button" data-f="${k}" aria-pressed="${v?.f === k}">${faccia(k)}${t}</button>`).join('')}</div>${corretto ? `<p class="muto" style="margin-top:12px">${esc(v.c.map(nome).join(', '))}${v.n ? `. ${esc(v.n)}` : ''}</p>` : ''}<button class="b" style="margin-top:14px" type="button" data-voce="${id}">${v ? 'Correggi o aggiungi un appunto' : 'Ha mangiato altro'}</button></section>
    <section style="padding-top:28px"><h2 style="margin-bottom:8px">Proteine negli ultimi 7 giorni</h2>${SETT.map(([n, t, d]) => { const k = conta[n] || 0; return `<div class="w"><span>${n}</span><span role="img" aria-label="${k} fatte">${Array.from({ length: Math.max(t, k) }, (_, i) => `<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="10" fill="${i < k ? COL.R : '#fff'}" stroke="${COL.R}" stroke-width="2.200"/>${i < k ? '<circle r="5.600" fill="none" stroke="#fff" stroke-width="1.600"/>' : ''}</svg>`).join('')}</span><em>${d}</em></div>`; }).join('')}</section>
    <section style="padding-top:26px"><h2>Per ora no</h2><div class="tre">${m === null || m < 12 ? `<a href="#taglio-miele"><b>${XX}Miele</b>fino a 12 mesi</a>` : ''}<a href="#guida-no"><b>${XX}Zucchero</b>fino a 2 anni</a><a href="#taglio-funghi"><b>${XX}Funghi</b>fino a 12 anni</a></div></section>${piede()}`;
  },
  tagli() {
    const q = nrm($('q').value), L = Object.entries(CIBI).filter(([, b]) => (!S.cat || (S.cat === 'F' ? b.fr || FRU.has(b.n) : S.cat === 'V' ? b.g === 'V' && !b.fr && !FRU.has(b.n) : b.g === S.cat)) && (!q || nrm(b.n).includes(q))).sort(([, a], [, b]) => a.n.localeCompare(b.n, 'it')), A = S.cat ? '' : atlante(q);
    return `<header style="padding-bottom:8px"><h1 style="grid-column:1/-1">Come si taglia</h1></header>
    <div class="ch" role="group" aria-label="Gruppo">${[['', 'Tutti'], ['F', 'Frutta'], ['V', 'Verdura'], ['G', 'Cereali'], ['R', 'Proteine'], ['O', 'Grassi'], ['X', 'Da evitare']].map(([k, t]) => `<button type="button" data-cat="${k}" aria-pressed="${S.cat === k}">${t}</button>`).join('')}</div>
    ${L.length ? `<div class="gr">${L.map(([k, b]) => `<a href="#taglio-${k}">${piattino(b.si || b.no, PLAST[b.g], b.g === 'X' ? 'no' : '')}${b.n}</a>`).join('')}</div>` : ''}
    ${A ? `<h2 class="pad" style="padding-top:26px">${L.length ? 'Altri alimenti nel libro' : 'Nel libro'}</h2><div class="nomi">${A}</div>` : ''}
    ${!L.length && !A ? `<p class="pad" style="padding-top:8px">«${esc($('q').value)}» non c’è. Nel dubbio vale la prova delle dita, che trovi qui sotto.</p><section style="padding-top:14px">${banda}</section>` : ''}
    ${LIB.pronto || S.cat || q ? '' : `<p class="muto pad" style="padding-top:22px">Con il libro collegato compaiono qui anche gli altri alimenti dell’atlante fotografico.</p>`}`;
  },
  taglio(id) {
    const b = CIBI[id]; if (!b) return V.tagli();
    const n = VOCI().filter(v => v.f !== 'n' && v.c.includes(id)).length, m = mesi(), nu = alDi(id).filter(a => !provati().has(a));
    return `${testa}<div class="tov due ${b.si && b.no ? '' : 'uno'}">${b.si ? `<figure>${piattino(b.si, PLAST[b.g], 'si')}<figcaption>Così sì</figcaption></figure>` : ''}${b.no ? `<figure>${piattino(b.no, '#dfe6ec', 'no')}<figcaption>${b.nt}</figcaption></figure>` : ''}</div>
    <section style="padding-top:18px"><h1>${b.n}</h1><p style="font-size:20px;font-weight:650;line-height:1.3;margin:10px 0 16px">${b.t}</p><ul class="el">${b.d.map(x => `<li>${x}</li>`).join('')}${b.g !== 'X' && m >= 9 && ['bast', 'bastv', 'spi', 'fet'].includes(b.si[0]) ? '<li>A questa età puoi aggiungere anche pezzetti piccoli, da prendere con due dita.</li>' : ''}${b.g !== 'X' && nu.length ? `<li>Contiene un allergene ancora da provare, ${nu.join(' e ').toLowerCase()}. <a href="#guida-allergeni">Come proporlo</a></li>` : ''}</ul>${n ? `<p class="muto" style="margin-top:14px">Nel diario ${n === 1 ? 'c’è 1 volta' : `c’è ${n} volte`}.</p>` : ''}</section>
    ${b.g === 'X' ? '' : `<section style="padding-top:18px;display:grid;gap:12px">${b.g === 'O' ? '' : banda}${!iniziato() ? '' : pasto().includes(id) ? '<a class="b" href="#oggi">È già nel piatto di oggi</a>' : `<button class="b p" type="button" data-metti="${id}">Mettilo ${S.pasto === 'cena' ? 'nella cena' : 'nel pranzo'} di oggi</button>`}</section>`}
    <section style="padding-top:20px">${brano(id)}</section>`;
  },
  diario() {
    const L = VOCI(), vis = S.tutto ? L : L.slice(0, 40), G = Map.groupBy ? Map.groupBy(vis, v => v.d) : vis.reduce((m, v) => m.set(v.d, [...(m.get(v.d) || []), v]), new Map), cibi = new Set(L.filter(v => v.f === 'a' || v.f === 'm').flatMap(v => v.c));
    return `<header><h1 style="grid-column:1/-1">Diario</h1><p class="muto" style="grid-column:1/-1">Guarda il viso, non quanto resta nel piatto.</p></header>
    <section><button class="b p" type="button" data-voce="">Aggiungi un pasto</button></section>
    <section>${L.length ? [...G].map(([d, X]) => `<h2 class="gio">${quando(d)}</h2>${X.map(v => `<div class="vo">${faccia(v.f)}<div><button type="button" data-voce="${v.id}">${cap(v.p)}. ${FACCE[v.f]}</button><br>${v.c.filter(c => c !== 'olio').map(c => CIBI[c] ? `<a href="#taglio-${c}">${CIBI[c].n}</a>` : `<span class="muto">${esc(nome(c))}</span>`).join('<span class="muto">, </span>')}${v.n ? `<span class="n">${esc(v.n)}</span>` : ''}</div></div>`).join('')}`).join('') : '<p style="padding-top:22px">Qui compariranno i pasti che segni con le faccine nella pagina Oggi.</p>'}${L.length > vis.length ? '<button class="b" style="margin-top:14px" type="button" data-tutto>Mostra tutto il diario</button>' : ''}</section>
    ${cibi.size ? `<section style="padding-top:26px"><h2>${cibi.size === 1 ? 'Un sapore scoperto' : `${cibi.size} sapori scoperti`}</h2></section>` : ''}
    <section style="padding-top:30px"><h2 style="margin-bottom:6px">Allergeni già proposti</h2>${ALL.map(k => { const n = L.filter(v => (v.f === 'a' || v.f === 'm') && v.c.some(c => alDi(c).includes(k))).length; return `<div class="w" style="grid-template-columns:1fr auto"><span>${k}</span><em>${n ? n === 1 ? 'assaggiato 1 volta' : `assaggiato ${n} volte` : 'non ancora'}</em></div>`; }).join('')}<a class="b" style="margin-top:14px" href="#guida-allergeni">Come proporli</a></section>`;
  },
  libro() {
    const testa1 = '<header><h1 style="grid-column:1/-1">Il libro</h1></header>', SEZ = [['cap', 'Capitoli'], ['segni', 'Segnalibri'], ['breve', 'In breve']];
    if (!LIB.pronto) return `${testa1}${senzaLibro()}<h2 class="pad" style="padding-top:26px">In breve</h2>${V.guida()}`;
    const pos = Dati.prendi('libro', 'pos') || { c: 0, b: 0 }, P = LIB.cap[pos.c] || LIB.cap[0], fat = LIB.cap.map((_, i) => Dati.prendi('libro', 'f' + i) || 0), f = LIB.cap.reduce((n, c, i) => n + fat[i] * c.b.length, 0) / LIB.cap.reduce((n, c) => n + c.b.length, 0);
    let sez = ''; for (let j = Math.min(pos.b, P.b.length - 1); j >= 0; j--) if (/[ts]/.test(P.b[j].k)) { sez = nudo(P.b[j].h); break; }
    return `${testa1}<div class="tov lib"><div class="cop1">Lo svezzamento è vostro<small>Carla Tomasini</small>${foto(LIB.cop) ? `<img alt="Copertina" src="${foto(LIB.cop)}">` : ''}</div><a class="car" href="#pagina-${pos.c}-${pos.b}"><small>${f ? 'Continua a leggere' : 'Comincia a leggere'}</small><b>${esc(sez || P.t)}</b><span class="bar"><i style="width:${Math.round(f * 100)}%"></i></span><small>${Math.round(f * 100)}% del libro</small></a></div>
    <div class="pad" style="padding-top:20px"><div class="sc" style="display:grid;grid-template-columns:repeat(3,1fr)" role="group" aria-label="Vista">${SEZ.map(([k, t]) => `<button type="button" data-lib="${k}" aria-pressed="${S.lib === k}">${t}</button>`).join('')}</div></div>
    ${S.lib === 'breve' ? V.guida() : S.lib === 'segni' ? segnalibri() : `<section class="gu" style="padding-top:12px">${LIB.cap.map((c, i) => `<a href="#pagina-${i}-0"><span>${esc(c.t)}<span class="bar"><i style="width:${Math.round(fat[i] * 100)}%"></i></span></span>${FR}</a>`).join('')}</section>`}`;
  },
  pagina(x) {
    const [c] = x.split('-').map(Number), C = LIB.cap[c]; if (!C) return V.libro();
    const T = C.b.map((b, j) => ({ ...b, j })).filter(b => b.k === 't'), su = LIB.cap[c + 1];
    return `<div class="top"><a href="#libro" data-in><svg viewBox="0 0 12 18" width="12" height="18" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2L3 9l7 7"/></svg>Indietro</a><div><button type="button" data-car aria-label="Cambia la grandezza del testo">Aa</button><button type="button" data-segna aria-label="Segnalibro" aria-pressed="false"><svg viewBox="0 0 22 26" aria-hidden="true"><path d="M3 2h16v21l-8-6-8 6z" fill="none" stroke="#53307f" stroke-width="2.800" stroke-linejoin="round"/></svg></button></div><span class="bar"><i id="av" style="width:0"></i></span></div>
    <article class="leg" style="--c:${[17, 18.5, 21, 24][S.car]}px"><h1>${esc(C.t)}</h1>${T.length > 1 ? `<details><summary>In questo capitolo</summary>${T.map(t => `<a href="#pagina-${c}-${t.j}">${t.h}</a>`).join('')}</details>` : ''}
    ${C.b.map((b, j) => blocco(b, j)).join('')}</article>
    ${su ? `<section style="padding-top:10px"><a class="b" href="#pagina-${c + 1}-0">Avanti, ${esc(su.t.replace(/^\d\. /, ''))}</a></section>` : ''}`;
  },
  cerca() {
    if (!LIB.pronto) return `<header><h1 style="grid-column:1/-1">Cerca nel libro</h1></header>${senzaLibro()}`;
    const q = piano($('q').value.trim()), R = []; if (q.length > 2) LIB.cap.forEach((c, i) => c.b.forEach((b, j) => { if (b.k === 'i' || !b.h) return; const t = nudo(b.h), k = piano(t).indexOf(q); if (k >= 0) R.push([i, j, t, k]); }));
    return `<header><h1 style="grid-column:1/-1">Cerca nel libro</h1><p class="muto" style="grid-column:1/-1">${q.length < 3 ? 'Scrivi almeno tre lettere, per esempio ferro o seggiolone.' : R.length ? R.length === 1 ? '1 passo trovato' : `${R.length} passi trovati${R.length > 80 ? ', ecco i primi 80' : ''}` : 'Questa parola non c’è nel libro.'}</p></header>
    <section>${R.slice(0, 80).map(([i, j, t, k]) => { const a = Math.max(0, k - 50); return `<a class="tro" href="#pagina-${i}-${j}"><small>${esc(LIB.cap[i].t)}</small>${a ? '…' : ''}${esc(t.slice(a, k))}<mark>${esc(t.slice(k, k + q.length))}</mark>${esc(t.slice(k + q.length, k + q.length + 90))}${k + q.length + 90 < t.length ? '…' : ''}</a>`; }).join('')}</section>`;
  },
  guida(id) {
    if (!id) return `<section class="gu" style="padding-top:12px"><a href="#emergenza"><span>Se non respira<span>Che cosa fare, passo per passo</span></span>${FR}</a>${Object.entries(GUIDA).map(([k, [t, s]]) => `<a href="#guida-${k}"><span>${t}<span>${s}</span></span>${FR}</a>`).join('')}</section><section style="padding-top:22px"><p class="muto">Schede scritte a partire da «Lo svezzamento è vostro» di Carla Tomasini, Edizioni Sonda. Non sostituiscono le indicazioni del pediatra.</p></section>`;
    const v = GUIDA[id]; if (!v) return `<header><h1 style="grid-column:1/-1">In breve</h1></header>${V.guida()}`;
    if (id === 'conato') return `${testa}<section><h1 style="margin-bottom:16px">${v[0]}</h1><div class="cop"><div><h3>L’aria passa</h3><ul class="el" style="margin-top:10px"><li>Tossisce, piange o fa rumore.</li><li>Fa una smorfia, spinge il cibo avanti e dopo un attimo ricomincia.</li><li><b>Restale accanto e lasciala fare.</b> Niente dita in bocca, niente pacche.</li></ul></div><div><h3>L’aria non passa</h3><ul class="el" style="margin-top:10px"><li>Non tossisce, non piange, non fa alcun suono.</li><li>Ha lo sguardo spaventato e cambia colore.</li><li><b>Bisogna agire subito.</b></li></ul></div><a class="b" style="background:#c4161c;border-color:#c4161c;color:#fff" href="#emergenza">Apri l’emergenza</a></div></section>${rimando(id)}`.replace('Restale accanto e lasciala fare', g('Restagli accanto e lascialo fare', 'Restale accanto e lasciala fare'));
    return `${testa}<section><h1>${v[0]}</h1><p class="muto" style="margin:8px 0 18px;font-size:18px">${v[1]}</p></section>${id === 'piatto' ? piatto(GUIDA_BASE) + '<div style="height:18px"></div>' : ''}<section><ul class="el" style="font-size:18.5px">${v[2].map(x => `<li>${x}</li>`).join('')}</ul></section>${rimando(id)}`;
  },
  emergenza(id) {
    const gr = id ? id === 'grande' : mesi() !== null && mesi() >= 12, lo = g('lo', 'la'), le = g('gli', 'le'), o = g('o', 'a');
    return `<div class="em"><div class="su" style="padding:0"><a href="#oggi" data-in><svg viewBox="0 0 12 18" width="12" height="18" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2L3 9l7 7"/></svg>Indietro</a></div><h1>Non respira, non tossisce, non piange?</h1><p>Se tossisce o piange, l’aria passa. Lascia${lo} tossire e resta${le} accanto.</p><a class="b" href="tel:144">Chiama il 144</a><button class="b gui" type="button" data-ritmo="${gr ? 'grande' : 'piccolo'}">Guidami nel ritmo</button></div>
    <div class="pad" style="padding-block:14px 12px"><div class="sc" style="display:grid;grid-template-columns:1fr 1fr" role="group" aria-label="Età"><button type="button" data-em="piccolo" aria-pressed="${!gr}">Meno di 1 anno</button><button type="button" data-em="grande" aria-pressed="${gr}">Più di 1 anno</button></div></div>
    <ol class="st"><li><div><b>Fai chiamare il 144</b>Se non c’è nessuno, chiama in vivavoce e comincia subito.</div></li>
    ${gr ? `<li><div><b>5 colpi fra le scapole</b>Piega${lo} in avanti, con una mano che sostiene il petto. Colpisci con il palmo dell’altra.${Manovre.schienaBambino}</div></li><li><div><b>5 spinte sull’addome</b>Da dietro, pugno fra ombelico e sterno, l’altra mano sopra. Tira con forza verso di te e in alto.${Manovre.addomeBambino}</div></li>` : `<li><div><b>5 colpi fra le scapole</b>A pancia in giù sull’avambraccio, appoggiato alla coscia. Testa più in basso del corpo, mandibola sostenuta, bocca libera. Colpisci con il palmo.${Manovre.schienaLattante}</div></li><li><div><b>5 compressioni sul torace</b>Gira${lo} sulla schiena, sulle tue ginocchia. Mani intorno al torace e due pollici sulla metà inferiore dello sterno. Premi con decisione.${Manovre.toraceLattante}</div></li>`}
    <li><div><b>Alterna 5 e 5</b>Continua finché tossisce, piange o respira.</div></li></ol>
    <section style="padding-top:22px"><h2>Se perde conoscenza</h2><p style="margin-top:8px">Il 144 dev’essere in linea, in vivavoce. Appoggia${lo} su un piano rigido. Se vedi il boccone in bocca toglilo, altrimenti non cercarlo con le dita.</p></section>
    <ol class="st" style="padding-top:10px"><li><div><b>5 soffi</b>${gr ? 'Testa un poco all’indietro e mento sollevato. Chiudi il naso, copri la bocca con la tua e soffia per un secondo.' : 'Testa diritta e mento appena sollevato. Copri con la tua bocca la sua bocca e il naso insieme e soffia per un secondo.'} Il petto deve alzarsi.${gr ? Manovre.soffioBambino : Manovre.soffioLattante}</div></li>
    <li><div><b>30 compressioni, poi 2 soffi</b>${gr ? 'Palmo di una mano sulla metà inferiore dello sterno, braccio teso.' : 'Due pollici sulla metà inferiore dello sterno, mani intorno al torace.'} Premi per almeno un terzo del torace, circa due volte al secondo, e lascia${lo} risalire ogni volta.${gr ? Manovre.massaggioBambino : Manovre.massaggioLattante}</div></li>
    <li><div><b>Non fermarti</b>Ripeti 30 e 2 finché respira o arrivano i soccorsi.<button class="b p" style="margin-top:12px" type="button" data-ritmo="${gr ? 'grande' : 'piccolo'}" data-rcp>Guidami nella rianimazione</button></div></li></ol>
    <section style="padding-top:24px;display:grid;gap:12px"><h2>Il video</h2><p>Guardalo adesso, con calma. In emergenza segui i disegni, che funzionano anche senza rete.</p><div id="video"><button class="b" type="button" data-video="${gr ? 'qenuc4AHE3Q' : '7gORxq1Kwr8'}">Guarda le manovre ${gr ? 'sopra l’anno' : 'sotto l’anno'}</button></div><p class="muto">${gr ? '' : 'Nel video le compressioni si fanno con il palmo di una mano. I disegni seguono le linee guida europee, che per i lattanti indicano i due pollici. '}Dr. Marco Squicciarini, giugno 2026. Il video sta su YouTube e serve la rete.</p></section>
    <section style="padding-top:24px;display:grid;gap:12px"><p><b>Niente dita alla cieca in bocca.</b> Dopo le manovre falla sempre visitare, anche se sta bene.</p><p class="muto">Sequenza secondo le linee guida europee ERC 2025. Chi ha seguito un corso di rianimazione pediatrica usa 15 compressioni e 2 soffi. Disegni e video non bastano, le manovre si imparano con un istruttore e un manichino. Il 144 vale in Svizzera, in Italia si chiama il 112.</p></section>`.replace('falla sempre', 'fal' + lo + ' sempre');
  }
};
const FRU = new Set(['Banana', 'Mela', 'Fragole', 'Uva', 'Avocado']);
const piede = () => window.Installata ? '' : '<section style="padding-top:26px"><button class="b" type="button" data-inst>Installa l’app</button></section>';
/* Pezzi del libro usati in più schermate */
const piano = s => [...s].map(c => c.normalize('NFD')[0].toLowerCase()).join('');
const blocco = (b, j) => { const q = `id="b${j}"`; if (b.k === 'i') return img(b.h, q + ' alt=""'); if (b.k === 't') return `<h2 ${q}>${b.h}</h2>`; if (b.k === 's') return `<h3 ${q}>${b.h}</h3>`;
  const el = b.h.startsWith('•'); return `<p ${q} class="${el ? 'l' : b.k}">${el ? b.h.replace(/^• ?/, '') : b.h}</p>` + (/2 dita sullo sterno/.test(nudo(b.h)) ? '<p class="nota"><b>Nota dell’app.</b> Il libro è del 2021. Dal 2025 le linee guida europee indicano i due pollici, con le mani intorno al torace. <a href="#emergenza">Apri l’emergenza</a></p>' : ''); };
const brano = id => { const d = LIB.pronto && dove(id); if (!d) return LIB.pronto || Dati.collegato() ? '' : '<div class="nel"><h3>Nel libro</h3><p>Con il libro collegato, qui compaiono il passo dell’atlante e la foto del taglio.</p><button class="b" type="button" data-coll>Collega il libro</button></div>';
  const B = LIB.cap[d[0]].b, tit = /[ts]/.test(B[d[1]].k), f = d[0] !== ATL() ? null : [d[1] - 1, d[1] - 2].map(j => B[j]).find(x => x?.k === 'i'), t = tit ? B.slice(d[1] + 1).find(x => x.k === 'p' || x.k === 'l')?.h : B[d[1]].h;
  return `<div class="nel"><h3>Nel libro</h3>${f ? img(f.h, `alt="Foto del taglio, ${esc(CIBI[id].n)}"`) : ''}${t ? `<p>${t}</p>` : ''}<a class="b" href="${pag(d)}">Apri la pagina</a></div>`; };
const rimando = id => { const d = LIB.pronto && dove(id); return d ? `<section style="padding-top:24px"><a class="b" href="${pag(d)}">Leggi nel libro</a></section>` : ''; };
let conScheda; const atlante = q => { const a = ATL(), M = new Map; if (a < 0) return ''; conScheda ||= new Set(Object.keys(CIBI).map(k => dove(k)).filter(d => d?.[0] === a).map(d => d[1]));
  LIB.cap[a].b.forEach((b, j) => { if (b.k !== 'i' && (q || !conScheda.has(j))) for (const [, n] of b.h.matchAll(/data-n="([^"]+)"/g)) if (n.length > 2 && !/^di /.test(n) && !M.has(n)) M.set(n, j); });
  return [...M].filter(([n]) => !q || nrm(n).includes(q)).sort(([x], [y]) => x.localeCompare(y, 'it')).map(([n, j]) => `<a href="#pagina-${a}-${j}">${cap(n)}</a>`).join(''); };
/* I segnalibri si riconoscono dal testo, così restano validi su ogni dispositivo */
const sid = t => { const r = caso0(t); return Math.floor(r() * 1e9).toString(36) + Math.floor(r() * 1e9).toString(36); };
const trovaS = t => { for (let c = 0; c < LIB.cap.length; c++) { const b = LIB.cap[c].b.findIndex(x => typeof x.h === 'string' && nudo(x.h).slice(0, 90) === t); if (b >= 0) return [c, b]; } return null; };
const segnalibri = () => { const L = Dati.tutti('segni').sort(([, a], [, b]) => b.q - a.q).map(([, x]) => [x.t, trovaS(x.t)]).filter(([, d]) => d); return L.length ? `<section class="gu" style="padding-top:12px">${L.map(([t, d]) => `<a href="${pag(d)}"><span>${esc(t.length > 70 ? t.slice(0, 70) + '…' : t)}<span>${esc(LIB.cap[d[0]].t)}</span></span>${FR}</a>`).join('')}</section>` : '<p class="pad" style="padding-top:18px">Ancora nessun segnalibro. Mentre leggi, tocca il nastro in alto a destra.</p>'; };
let qui = { c: 0, b: 0 };
const inLettura = () => { const y = $('m').getBoundingClientRect().top + 74; return [...document.querySelectorAll('.leg [id^=b]')].find(e => e.getBoundingClientRect().bottom > y); };
const testoS = () => { const B = LIB.cap[qui.c].b; for (let j = qui.b; j >= 0; j--) if (/[ts]/.test(B[j].k)) return nudo(B[j].h).slice(0, 90); const p = B.slice(qui.b).find(x => x.k !== 'i' && x.h); return p ? nudo(p.h).slice(0, 90) : ''; };
const nastro = () => { const b = document.querySelector('[data-segna]'); if (!b) return; const si = !!Dati.prendi('segni', sid(testoS())); b.setAttribute('aria-pressed', si); b.querySelector('path').setAttribute('fill', si ? '#53307f' : 'none'); };
let ts; const leggo = () => { const m = $('m'); if (!/^pagina/.test(ora) || !m.querySelector('.leg')) return; const max = m.scrollHeight - m.clientHeight, q = max > 0 ? Math.min(1, m.scrollTop / max) : 1; $('av').style.width = q * 100 + '%'; clearTimeout(ts); ts = setTimeout(() => { const e = inLettura(), c = +ora.split('-')[1]; if (!e || !m.contains(e)) return; qui = { c, b: +e.id.slice(1) }; const p = Dati.prendi('libro', 'pos'); if (p?.c !== qui.c || p?.b !== qui.b) Dati.metti('libro', 'pos', qui, true); if (q > (Dati.prendi('libro', 'f' + c) || 0) + .004) Dati.metti('libro', 'f' + c, +q.toFixed(3), true); nastro(); }, 250); };
async function apriLibro() { try { const b = await Dati.file('libro.json'); if (!b) return; const L = JSON.parse(await b.text()); for (const k in URLF) { URL.revokeObjectURL(URLF[k]); delete URLF[k]; } LIB = { ...L, pronto: true }; conScheda = null; for (let i = 0; i < L.pacchi; i++) PAC[i] = await Dati.file(`foto-${i + 1}.bin`); } catch (e) { console.warn(e); } }

const nrm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
let storia = [], ora = '', giorno = oggi();
function mostra(tieni) {
  const h = decodeURIComponent(location.hash.slice(1)) || 'oggi', [v, ...x] = h.split('-'), m = $('m'), y = m.scrollTop;
  if (!tieni && ora && ora !== h && !(/^emergenza/.test(h) && /^emergenza/.test(ora)) && !(/^pagina/.test(h) && /^pagina/.test(ora))) { if (storia.at(-1) === h) storia.pop(); else if (!/^(oggi|tagli|diario|libro)$/.test(h) || /^(taglio|guida-|emergenza|pagina|cerca)/.test(ora)) storia.push(ora); else storia = []; }
  ora = h; m.innerHTML = (Object.hasOwn(V, v) ? V[v] : V.oggi)(x.join('-')); m.scrollTop = tieni ? y : 0;
  document.querySelectorAll('[data-in]').forEach(a => { a.href = '#' + (storia.at(-1) || 'oggi'); });
  const sez = v === 'taglio' ? 'tagli' : /^(guida|pagina|cerca)$/.test(v) ? 'libro' : Object.hasOwn(V, v) ? v : 'oggi', nl = sez === 'libro';
  $('q').placeholder = nl ? 'Nel libro…' : 'Come taglio…'; $('q').setAttribute('aria-label', nl ? 'Cerca nel libro' : 'Cerca un alimento');
  if (v === 'pagina' && LIB.pronto && !tieni) { const b = +x[1], e = b > 0 && $('b' + b); if (e) { m.scrollTop += e.getBoundingClientRect().top - m.getBoundingClientRect().top - 74; e.classList.add('qui'); } leggo(); nastro(); }
  document.querySelectorAll('nav a').forEach(a => a.getAttribute('href') === '#' + sez ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (!/^(tagli|taglio|cerca|pagina)$/.test(v) && document.activeElement !== $('q')) $('q').value = '';
}
let tm, alle = 0; const di = t => { const p = $('msg'); alle = Date.now(); p.textContent = t; p.classList.add('si'); clearTimeout(tm); tm = setTimeout(() => p.classList.remove('si'), 2600); };

/* Finestra per aggiungere o correggere un pasto */
let W = null;
const apriVoce = id => { const v = id && Dati.prendi('voci', id); W = { id, p: id ? id.slice(11) : S.pasto, f: v?.f || '', c: new Set(v ? v.c : id ? pasto(id) : ['olio']) }; $('dvt').textContent = v ? 'Correggi il pasto' : 'Un pasto nel diario'; $('vd').value = id ? id.slice(0, 10) : oggi(); $('vd').max = oggi(); $('vn').value = v?.n || ''; $('va').value = ''; $('ve').textContent = ''; $('vx').hidden = !v; voceDis(); $('dvoce').showModal(); $('dvoce').scrollTop = 0; };
const voceDis = () => { document.querySelectorAll('[data-vp]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vp === W.p)); const y = $('vc').scrollTop, scelti = [...W.c], altri = Object.keys(CIBI).filter(c => CIBI[c].g !== 'X' && !W.c.has(c)).sort((a, b) => CIBI[a].n.localeCompare(CIBI[b].n, 'it'));
  $('vc').innerHTML = [...scelti, ...altri].map(c => `<button type="button" data-vc="${esc(c)}" aria-pressed="${W.c.has(c)}">${esc(nome(c))}</button>`).join(''); $('vc').scrollTop = y; $('vf').innerHTML = Object.entries(FACCE).map(([k, t]) => `<button type="button" data-vf="${k}" aria-pressed="${W.f === k}">${faccia(k)}${t}</button>`).join(''); };
const altroCibo = () => { const t = $('va').value.trim().replace(/\s+/g, ' ').slice(0, 60); if (!t) return; for (const x of t.split(',').map(s => s.trim()).filter(Boolean)) { const k = Object.keys(CIBI).find(c => nrm(CIBI[c].n) === nrm(x)); W.c.add(k || '+' + cap(x)); } $('va').value = ''; };
$('dvoce').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.vp) W.p = d.vp; else if (d.vc) W.c.has(d.vc) ? W.c.delete(d.vc) : W.c.add(d.vc); else if (d.vf) W.f = d.vf; else return; voceDis(); });
$('va').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); altroCibo(); voceDis(); } });
$('fvoce').addEventListener('submit', e => { e.preventDefault(); altroCibo(); const id = $('vd').value + '-' + W.p; if (!W.c.size || !W.f) { voceDis(); $('ve').textContent = W.f ? 'Scegli almeno un alimento.' : 'Scegli una faccina.'; $('ve').scrollIntoView({ block: 'center' }); return; }
  if (id !== W.id && Dati.prendi('voci', id) && !W.sopra) { W.sopra = true; $('ve').textContent = 'In quel giorno c’è già questo pasto. Tocca ancora Salva per sostituirlo.'; $('ve').scrollIntoView({ block: 'center' }); return; }
  if (W.id && W.id !== id && Dati.prendi('voci', W.id)) Dati.metti('voci', W.id, null); const n = $('vn').value.trim().slice(0, 500); Dati.metti('voci', id, { f: W.f, c: [...W.c], ...(n ? { n } : {}) }); $('dvoce').close(); mostra(true); di('Segnato nel diario'); });
$('vx').onclick = () => { Dati.metti('voci', W.id, null); $('dvoce').close(); mostra(true); di('Tolto dal diario'); };
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if ((e.target === d && d.id !== 'dvoce') || e.target.closest('[data-chiudi]')) d.close(); }));

/* Guida a mani libere: i disegni si alternano da soli e lo schermo resta acceso */
let gt = [], luce = null;
const fermaGuida = () => { gt.forEach(clearTimeout); gt = []; };
function guidami(gr, rcp) {
  const D = $('dritmo'), M = Manovre, lo = g('lo', 'la');
  const scena = (titolo, sotto, svg, sec, poi, passo) => { fermaGuida(); $('rt').textContent = titolo; $('rs').textContent = sotto; $('rf').innerHTML = svg; const k = $('rf').querySelector('.mn-k'); if (passo && k) { let n = 0; const su = () => { k.textContent = Math.min(++n, passo[0]); if (n < passo[0]) gt.push(setTimeout(su, passo[1])); }; su(); } gt.push(setTimeout(poi, sec * 1000)); };
  const colpi = () => scena('5 colpi fra le scapole', gr ? 'Piegat' + g('o', 'a') + ' in avanti, sostieni il petto' : 'Testa in basso, mandibola sostenuta', gr ? M.schienaBambino : M.schienaLattante, 6, () => scena(gr ? 'Mettiti dietro' : `Gira${lo} sulla schiena`, gr ? 'Pugno fra ombelico e sterno' : 'Due pollici sullo sterno, mani intorno al torace', gr ? M.addomeBambino.replace(/class="mn"/, 'class="mn mn-fermo"') : M.toraceLattante.replace(/class="mn"/, 'class="mn mn-fermo"'), 2.5, spinte));
  const spinte = () => scena(gr ? '5 spinte sull’addome' : '5 compressioni sul torace', gr ? 'Verso di te e in alto' : 'Premi con decisione, poi rilascia', gr ? M.addomeBambino : M.toraceLattante, 6, () => scena(gr ? 'Di nuovo in avanti' : `Gira${lo} di nuovo a pancia in giù`, 'Se non ha ancora ripreso a respirare', (gr ? M.schienaBambino : M.schienaLattante).replace(/class="mn"/, 'class="mn mn-fermo"'), 2.5, colpi));
  const soffi = n => scena(`${n} soffi`, gr ? 'Naso chiuso, il petto deve alzarsi' : 'Bocca e naso insieme, il petto deve alzarsi', gr ? M.soffioBambino : M.soffioLattante, n * 3, premi, [n, 3000]);
  const premi = () => scena('30 compressioni', 'Forte e veloce, poi rilascia', gr ? M.massaggioBambino : M.massaggioLattante, 16.9, () => soffi(2), [30, 545.4]);
  $('rx').textContent = rcp ? 'Torna alle manovre' : 'Ha perso conoscenza'; $('rx').onclick = () => guidami(gr, !rcp); $('rfine').textContent = rcp ? 'Continua finché respira o arrivano i soccorsi.' : 'Fermati appena tossisce, piange o respira.';
  if (!D.open) { D.showModal(); navigator.wakeLock?.request('screen').then(l => { luce = l; if (!D.open) l.release(); }).catch(() => {}); } if (rcp) soffi(5); else colpi();
}
$('dritmo').addEventListener('close', () => { fermaGuida(); $('rf').innerHTML = ''; luce?.release().catch(() => {}); luce = null; });

/* Per chi è il piatto */
let fem = 0; const femDis = () => document.querySelectorAll('#feta [data-f]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.f === fem));
$('feta').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { fem = +b.dataset.f; femDis(); } });
$('feta').addEventListener('submit', e => { e.preventDefault(); Dati.metti('base', 'bimbo', { nato: $('dnato').value, f: fem }); $('deta').close(); mostra(true); });
$('dsegni').onclick = () => { Dati.metti('base', 'inizio', null); $('deta').close(); mostra(); };

$('m').addEventListener('click', e => {
  const c = e.target.closest('[data-c]'); if (c) { location.hash = 'taglio-' + c.dataset.c; return; }
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.p) S.pasto = d.p;
  else if ('altro' in d) { const id = idP(), v = Dati.prendi('piatti', id), n = (v?.g || 0) + 1; Dati.metti('piatti', id, { c: proponi(id, n), g: n }); $('m').scrollTo({ top: 0 }); mostra(); return; }
  else if (d.f) { const id = idP(), v = Dati.prendi('voci', id); if (v?.f === d.f) { if (v.n || v.c.join() !== pasto(id).join()) return apriVoce(id); Dati.metti('voci', id, null); di('Tolto dal diario'); } else { const L = pasto(id); Dati.metti('piatti', id, { ...(Dati.prendi('piatti', id) || {}), c: L }); Dati.metti('voci', id, v ? { ...v, f: d.f } : { f: d.f, c: L }); di('Segnato nel diario'); } }
  else if ('voce' in d) return apriVoce(d.voce);
  else if ('cat' in d) S.cat = d.cat;
  else if ('tutto' in d) S.tutto = 1;
  else if (d.lib) S.lib = d.lib;
  else if ('imp' in d) { $('imp').showModal(); return; }
  else if ('coll' in d) return Dati.collega();
  else if ('inst' in d) return window.Installa();
  else if ('car' in d) { const e = inLettura(); S.car = (S.car + 1) % 4; salva(); document.querySelector('.leg').style.setProperty('--c', [17, 18.5, 21, 24][S.car] + 'px'); if (e) $('m').scrollTop += e.getBoundingClientRect().top - $('m').getBoundingClientRect().top - 74; return; }
  else if ('segna' in d) { const t = testoS(), k = sid(t); if (Dati.prendi('segni', k)) { Dati.metti('segni', k, null); di('Segnalibro tolto'); } else { Dati.metti('segni', k, { t, q: Date.now() }); di('Segnalibro messo'); } nastro(); return; }
  else if (d.metti) { const id = idP(), L = [...pasto(id)]; L['GRVO'.indexOf(CIBI[d.metti].g)] = d.metti; Dati.metti('piatti', id, { ...(Dati.prendi('piatti', id) || {}), c: L }); location.hash = 'oggi'; di(`${CIBI[d.metti].n} ${S.pasto === 'cena' ? 'nella cena' : 'nel pranzo'} di oggi`); return; }
  else if ('eta' in d) { const x = bimbo(); fem = x.f ? 1 : 0; femDis(); $('dnato').value = x.nato || ''; $('dnato').max = oggi(); $('dsegni').hidden = !iniziato(); $('deta').showModal(); return; }
  else if ('via' in d) { Dati.metti('base', 'inizio', oggi()); mostra(); return; }
  else if ('ritmo' in d) return guidami(d.ritmo === 'grande', 'rcp' in d);
  else if (d.video) { $('video').innerHTML = navigator.onLine ? `<iframe title="Video delle manovre" src="https://www.youtube-nocookie.com/embed/${d.video}?autoplay=1&rel=0&playsinline=1&hl=it" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><p class="muto" style="margin-top:8px">Se non parte, <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${d.video}">aprilo su YouTube</a>.</p>` : '<p>Per il video serve la rete. I disegni qui sopra funzionano lo stesso.</p>'; return; }
  else if (d.em) { location.replace('#emergenza-' + d.em); return; }
  else return;
  salva(); mostra(true);
});
$('m').addEventListener('scroll', leggo, { passive: true });
$('m').addEventListener('change', e => { const i = e.target.dataset.seg; if (i === undefined) return; const s = [0, 1, 2, 3].map(k => (Dati.prendi('base', 'segnali') || [])[k] || 0); s[i] = +e.target.checked; Dati.metti('base', 'segnali', s); mostra(true); document.querySelector(`[data-seg="${i}"]`)?.focus({ preventScroll: true }); });
const nelLibro = () => /^(libro|guida|pagina|cerca)/.test(ora);
$('q').addEventListener('input', () => { if (nelLibro()) { if (location.hash === '#cerca') mostra(); else location.hash = 'cerca'; return; } S.cat = ''; if (location.hash === '#tagli') mostra(); else location.hash = 'tagli'; });
$('q').addEventListener('focus', () => { if (nelLibro()) return; if (location.hash !== '#tagli') location.hash = 'tagli'; });
$('q').addEventListener('keydown', e => { if (e.key === 'Enter') { const a = document.querySelector('.gr a, .tro, .nomi a'); if (a) { $('q').blur(); location.hash = a.getAttribute('href').slice(1); } } });
let eraLibro = /^#(libro|guida|pagina|cerca)/.test(location.hash);
addEventListener('hashchange', () => { const ora1 = /^#(libro|guida|pagina|cerca)/.test(location.hash); if (ora1 !== eraLibro) { $('q').value = ''; eraLibro = ora1; } mostra(); if (Date.now() - alle > 400) $('msg').classList.remove('si'); });
/* a mezzanotte cambia il giorno, anche se l'app è rimasta aperta */
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && giorno !== oggi()) { giorno = oggi(); S.pasto = new Date().getHours() < 15 ? 'pranzo' : 'cena'; if (!document.querySelector('dialog[open]') && !/^emergenza/.test(ora)) mostra(true); } });
/* novità dallo spazio privato: il diario di un altro telefono, il libro appena scaricato, le foto */
Dati.su(async che => {
  if (/^emergenza/.test(ora) && !/^dati|libro/.test(che)) return; /* niente ridisegni mentre si seguono le manovre */
  if (che === 'dati/libro.json' || che === 'libro.json') { await apriLibro(); if (/^emergenza/.test(ora)) return; return mostra(/^pagina/.test(ora) ? false : true); }
  if (/^dati\/foto/.test(che)) { const i = +/\d+/.exec(che)[0] - 1; PAC[i] = await Dati.file(`foto-${i + 1}.bin`); document.querySelectorAll('img[data-foto]:not([src])').forEach(x => { const u = foto(+x.dataset.foto); if (u) x.src = u; }); if (ora === 'libro') mostra(true); return; }
  if (/^pagina/.test(ora)) return nastro(); if (document.activeElement === $('q') || document.querySelector('#dvoce[open],#deta[open]')) return; mostra(true);
});
apriLibro().then(() => mostra());
}
