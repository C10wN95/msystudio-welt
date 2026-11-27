export const meta = {
  name: 'entwicklungsrunde',
  description: 'Entwicklungsrunde mit der simulierten Welt von MSY Studio: 100 zufaellig gezogene Figuren, Stimmung aller, Wortmeldungen der Redenden, Diskussion, Bericht mit Gewichtung nach Herkunft der Meinung, Begruendung je Meinung und Ergebnis nach Gruppen',
  whenToUse: 'Vor jeder Entscheidung, was oder wie gebaut wird, wenn Menschen es erleben. Mit wiederholen: true laeuft dieselbe Runde mit denselben Figuren zweimal, und der Bericht zeigt, was in beiden Durchgaengen gleich herauskommt. args: {welt, thema, frage, produkt, material, materialText, seed, anzahl, maxRedner, groesse, ausgabe, projektablage, startbefehl, sparModell, sparEffort, diskussionModell, diskussionEffort, berichtModell, berichtEffort, maxBilder, wiederholen}',
  phases: [
    { title: 'Stimmung', detail: 'alle Gezogenen: Interesse, erster Gedanke, Begruendung, reden oder schweigen' },
    { title: 'Wortmeldungen', detail: 'wer redet, sagt ausfuehrlich seine Meinung und warum' },
    { title: 'Diskussion', detail: 'das Meeting als Ganzes' },
    { title: 'Bericht', detail: 'Auswertung mit Gewichtung nach Herkunft, nach Gruppen und (mit wiederholen) Vergleich der Durchgaenge' },
  ],
}

// Teil von MSY-Welt (simulierte Welt von MSY Studio). Aufruf mit dem Workflow-Werkzeug von Claude Code:
//   Workflow({scriptPath: '<pfad>/werkzeug/entwicklungsrunde.js', args: {...}})
// Pflicht: welt (Ordner mit figuren-01.json usw.), thema, frage, ausgabe (Ordner fuer diesen Lauf).
// Wahlweise: seed (Zahl, wiederholbare Ziehung; sonst aus thema und frage), anzahl (Standard 100), maxRedner (25), groesse (Zahl der Figuren, 1000),
//   projektablage (zweiter Ordner, z. B. im eigenen privaten Projekt, in den der Bericht zusaetzlich geschrieben wird),
//   startbefehl (Vorsatz fuer Rechenlaeufe der Agenten, z. B. ein Starter mit niedriger Prioritaet),
//   sparModell (z. B. 'haiku': Modell NUR fuer die Stimmung aller Gezogenen, Standard 'sonnet'; spart Tokens),
//   sparEffort (z. B. 'low': Denkaufwand NUR fuer die Stimmung, Standard 'medium').
//   Wortmeldungen (sonnet, medium), Diskussion und Bericht bleiben davon unberuehrt.
//   diskussionModell, diskussionEffort (z. B. 'sonnet', 'medium': Modell und Denkaufwand fuer die Diskussion),
//   berichtModell, berichtEffort (Modell und Denkaufwand fuer den Bericht). Ohne diese Angaben laufen Diskussion und Bericht wie
//     bisher mit dem Modell der Sitzung. Ein schwaecheres Modell spart Tokens, kann das Meeting und den Bericht aber flacher machen;
//     Laeufe, die verglichen werden, mit denselben Einstellungen fahren.
//   maxBilder (Standard 8, kleinster Wert 1; 0 und kleinere Zahlen ergeben 1): So viele Bilder des Materials sieht jeder Agent hoechstens. Bilder sind Dateien in material
//     mit der Endung png, jpg, jpeg, gif, webp oder bmp (Ordner werden nicht durchsucht). Sind es mehr, werden sie gleichmaessig ueber die
//     Liste verteilt ausgewaehlt (erstes und letztes Bild immer dabei); die Reihenfolge in material zaehlt also. Jeder Agent oeffnet jedes
//     Bild hoechstens einmal. Andere Dateien des Materials sind nicht begrenzt. Laeufe, die verglichen werden, mit demselben Wert fahren.
//   wiederholen (true; Standard aus): Dieselbe Runde laeuft ein zweites Mal mit denselben Figuren (gleiche Ziehung, gleiche Regel fuer die
//     Redner, aber neue Stimmung, Wortmeldungen und Diskussion). Das Skript zaehlt, wo beide Durchgaenge uebereinstimmen (Interesse,
//     Nutzungsabsicht, wer redet, je Gruppe), der Bericht zeigt es. Durchgang 2 liegt unter <ausgabe>/durchgang-2/. Kostet etwa das Doppelte.
// Immer dabei: Zu jeder Meinung (Stimmung und Wortmeldung) gibt die Figur einen kurzen Satz Begruendung (Feld begruendung), der Bericht
//   nennt ihn bei der Meinung. Ergebnis nach Gruppen (zahlen.nach_gruppen), im Skript gezaehlt aus den Feldern des Steckbriefs:
//   Lebenslage aus status (schule = Schueler, ausbildung und studium = Auszubildende und Studierende, erwerbstaetig = Berufstaetige,
//   rente = Rentner, arbeitslos = Arbeitssuchende, alles andere = Sonstige; jede Figur genau einmal), dazu quer Eltern (mindestens ein Kind
//   in kinder_ids, kleine_kinder oder kinder_ausserhalb, auch erwachsene Kinder) und Eltern mit Kindern unter 12 (kleine_kinder).
// Redner: Wollen mehr Figuren reden als maxRedner, reden zuerst einige Kritiker (Interesse bis 3), dann die mit dem hoechsten Interesse.
//   Bei Gleichstand entscheidet eine aus dem Startwert gemischte Reihenfolge, nicht die Kennung (die Kennungen sind nach Laendern
//   vergeben). Gleicher Startwert und gleiche Stimmung ergeben dieselben Redner.
// Figuren: figuren-01.json enthaelt F0001-F0100, figuren-02.json F0101-F0200 usw.

const A = args || {}
if (!A.welt || !A.thema || !A.frage || !A.ausgabe) throw new Error('entwicklungsrunde braucht args.welt, args.thema, args.frage und args.ausgabe')
const WELT = String(A.welt).replace(/[\\/]+$/, '')
const GROESSE = A.groesse || 1000
const anzahl = Math.max(10, Math.min(200, A.anzahl || 100))
const maxRedner = Math.max(5, Math.min(40, A.maxRedner || 25))
const material = Array.isArray(A.material) ? A.material : (A.material ? [A.material] : [])
const produkt = A.produkt || 'ein Produkt von MSY Studio'
const stimmungModell = A.sparModell || 'sonnet'
const stimmungEffort = A.sparEffort || 'medium'
// Modell und Denkaufwand fuer Diskussion und Bericht; ohne Angabe bleibt es beim Modell der Sitzung
const wahl = (modell, effort) => Object.assign({}, modell ? { model: modell } : {}, effort ? { effort: effort } : {})
const DISKUSSION_WAHL = wahl(A.diskussionModell, A.diskussionEffort)
const BERICHT_WAHL = wahl(A.berichtModell, A.berichtEffort)
// maxBilder: ohne Angabe 8; jede Zahl unter 1 (auch 0) ergibt 1
const maxBilderZahl = Math.floor(Number(A.maxBilder))
const maxBilder = Math.max(1, Math.min(200, (A.maxBilder === undefined || A.maxBilder === null || A.maxBilder === '' || !Number.isFinite(maxBilderZahl)) ? 8 : maxBilderZahl))
const wiederholen = A.wiederholen === true

function hash(text) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}
function prng(seed) {
  let a = seed >>> 0
  return function () {
    a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const seed = typeof A.seed === 'number' ? A.seed : hash(A.thema + '|' + A.frage)
const zufall = prng(seed)
const gezogen = new Set()
while (gezogen.size < anzahl) gezogen.add(1 + Math.floor(zufall() * GROESSE))
const ids = Array.from(gezogen).sort((a, b) => a - b).map(n => 'F' + String(n).padStart(4, '0'))
const datei = id => WELT + '/figuren-' + String(Math.ceil(Number(id.slice(1)) / 100)).padStart(2, '0') + '.json'

// Bilder: hoechstens maxBilder, gleichmaessig ueber die Liste verteilt, jedes hoechstens einmal ansehen
const IST_BILD = /\.(png|jpe?g|gif|webp|bmp)$/i
const bilder = material.filter(m => IST_BILD.test(m))
const andereDateien = material.filter(m => !IST_BILD.test(m))
function bilderAuswahl(liste, max) {
  if (liste.length <= max) return liste.slice()
  if (max === 1) return [liste[0]]
  const out = []
  for (let i = 0; i < max; i++) out.push(liste[Math.round(i * (liste.length - 1) / (max - 1))])
  return out
}
const gezeigt = bilderAuswahl(bilder, maxBilder)

const REGELN = 'Regeln:\n' +
  '- Dies ist eine SIMULATION von MSY Studio. Gesucht ist echtes Verhalten: Desinteresse, Missverständnisse, Schweigen und Lautstärke gehören dazu.\n' +
  '- Nichts committen. Nichts außerhalb von ' + A.ausgabe + (A.projektablage ? ' und ' + A.projektablage : '') + ' schreiben. Keine Dienste oder Live-Systeme anfassen. Kein eingebauter Browser, kein Chrome, kein file://.\n' +
  '- Lies nur das Material und die Welt-Dateien. Erfinde nichts über das Produkt, was das Material nicht zeigt.' +
  (A.startbefehl ? '\n- Rechenläufe, auch kurze node- oder python-Prüfungen, nur über diesen Startbefehl: ' + A.startbefehl + ' <befehl>.' : '')
const MATERIAL = 'PRODUKT: ' + produkt + '\nTHEMA: ' + A.thema + '\nFRAGE: ' + A.frage + '\n' +
  (andereDateien.length ? 'MATERIAL (mit dem Read-Werkzeug ansehen):\n' + andereDateien.map(m => '- ' + m).join('\n') + '\n' : '') +
  (gezeigt.length
    ? 'BILDER (mit dem Read-Werkzeug ansehen):\n' + gezeigt.map(m => '- ' + m).join('\n') + '\n' +
      'Sieh dir jedes dieser Bilder genau einmal an, gleich zu Beginn, und merk dir, was du brauchst. Öffne danach kein Bild erneut und keine anderen Bilder.' +
      (bilder.length > gezeigt.length ? ' Zum Material gehören weitere ' + (bilder.length - gezeigt.length) + ' Bilder, die du nicht siehst; urteile nur über das, was du gesehen hast.' : '') + '\n'
    : '') +
  (material.length ? '' : 'Kein Datei-Material.') +
  (A.materialText ? '\nMATERIAL ALS TEXT:\n' + A.materialText : '')

const STIMMUNG = {
  type: 'object',
  properties: {
    figuren: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          alter: { type: 'integer' },
          geschlecht: { type: 'string' },
          land: { type: 'string' },
          ort: { type: 'string' },
          taetigkeit: { type: 'string' },
          status: { type: 'string' },
          kinder_ids: { type: 'array', items: { type: 'string' } },
          kleine_kinder: { type: 'array', items: { type: 'integer' } },
          kinder_ausserhalb: { type: 'integer', minimum: 0 },
          denkstil: { type: 'string', enum: ['Mensch', 'KI'] },
          spielt_solche_dinge: { type: 'string', enum: ['oft', 'manchmal', 'nie'] },
          interesse: { type: 'integer', minimum: 0, maximum: 10 },
          wuerde_nutzen: { type: 'string', enum: ['ja', 'vielleicht', 'nein'] },
          erster_gedanke: { type: 'string' },
          begruendung: { type: 'string' },
          spricht: { type: 'boolean' },
          warum_reden_oder_schweigen: { type: 'string' },
        },
        required: ['id', 'name', 'alter', 'geschlecht', 'land', 'ort', 'taetigkeit', 'status', 'kinder_ids', 'kleine_kinder', 'kinder_ausserhalb', 'denkstil', 'spielt_solche_dinge', 'interesse', 'wuerde_nutzen', 'erster_gedanke', 'begruendung', 'spricht', 'warum_reden_oder_schweigen'],
      },
    },
  },
  required: ['figuren'],
}

const WORT = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    aussage: { type: 'string' },
    begruendung: { type: 'string' },
    gefaellt: { type: 'array', items: { type: 'string' } },
    stoert: { type: 'array', items: { type: 'string' } },
    unklar: { type: 'array', items: { type: 'string' } },
    vorschlag: { type: 'string' },
    wuerde_nutzen_10: { type: 'integer', minimum: 1, maximum: 10 },
  },
  required: ['id', 'aussage', 'begruendung', 'gefaellt', 'stoert', 'unklar', 'vorschlag', 'wuerde_nutzen_10'],
}

const DISKUSSION = {
  type: 'object',
  properties: {
    verlauf_kurz: { type: 'string' },
    meinungswechsel: { type: 'array', items: { type: 'string' } },
    einig: { type: 'array', items: { type: 'string' } },
    streit: { type: 'array', items: { type: 'string' } },
    leise_mehrheit: { type: 'string' },
  },
  required: ['verlauf_kurz', 'meinungswechsel', 'einig', 'streit', 'leise_mehrheit'],
}

const BERICHT = {
  type: 'object',
  properties: {
    datei: { type: 'string' },
    kurzfassung: { type: 'string' },
    kernpunkte: { type: 'array', items: { type: 'string' } },
    empfehlungen: { type: 'array', items: { type: 'string' } },
    wer_ist_relevant: { type: 'string' },
    fuer_gruender: { type: 'string' },
    offen: { type: 'string' },
  },
  required: ['datei', 'kurzfassung', 'kernpunkte', 'empfehlungen', 'wer_ist_relevant', 'fuer_gruender', 'offen'],
}

// Ein Durchgang: Stimmung, Wortmeldungen, Diskussion. Durchgang 2 (wiederholen) nutzt dieselben Figuren und dieselbe Redner-Regel.
async function durchgang(nr) {
  const ord = nr === 1 ? A.ausgabe : A.ausgabe + '/durchgang-2'
  const zu = nr === 1 ? '' : ' [D2]'

  // 1. Stimmung: alle Gezogenen in Zehnergruppen
  phase('Stimmung')
  const gruppen = []
  for (let i = 0; i < ids.length; i += 10) gruppen.push(ids.slice(i, i + 10))
  const stimmung = [].concat(...(await parallel(gruppen.map((g, k) => () => {
    const dateien = Array.from(new Set(g.map(datei)))
    return agent(
      'Du simulierst einen Teil einer Entwicklungsrunde von MSY Studio. Im Raum sitzen ' + anzahl + ' zufällig gezogene Figuren aus der simulierten Welt. Du übernimmst diese ' + g.length + ':\n' +
      g.join(', ') + '\nIhre vollständigen Steckbriefe stehen in: ' + dateien.join(', ') + ' (nur diese IDs lesen).\n\n' + MATERIAL + '\n\n' +
      'Für jede dieser Figuren simulierst du ehrlich, was in ihr vorgeht, wenn das Thema vorgestellt wird. Maßgeblich sind Alter, Leben, Sorgen, Interessen, Gewohnheiten und Denkstil (Mensch = Bauchgefühl; KI = nüchtern und systematisch).\n' +
      '- Viele interessiert ein Thema nicht, manche verstehen es nicht, manche sind abgelenkt. Das ist erwünscht.\n' +
      '- spricht: Würde diese Person im Meeting etwas sagen? Schüchterne, Desinteressierte und Überforderte schweigen oft, Laute reden auch ohne Ahnung.\n' +
      '- erster_gedanke: ein Satz in ihren eigenen Worten.\n' +
      '- begruendung: ein kurzer Satz, warum diese Person so denkt, aus ihrem Leben und Steckbrief (nicht das Material nacherzählen).\n' +
      '- Übernimm alter, geschlecht, land, ort, taetigkeit (Beruf oder Schule), status, kinder_ids, kleine_kinder und kinder_ausserhalb genau aus dem Steckbrief. Fehlt eines der Kinder-Felder, setze eine leere Liste oder 0.\n\n' + REGELN,
      { label: 'Stimmung ' + (k + 1) + ' (' + g[0] + '–' + g[g.length - 1] + ')' + zu, phase: 'Stimmung', schema: STIMMUNG, model: stimmungModell, effort: stimmungEffort }
    ).then(r => (r && r.figuren) ? r.figuren : [])
  }))).filter(Boolean))
  log('Stimmung' + zu + ': ' + stimmung.length + ' von ' + ids.length + ' Figuren, davon ' + stimmung.filter(f => f.spricht).length + ' wollen reden')

  // 2. Wortmeldungen: wer redet (deterministisch begrenzt, Kritiker bleiben dabei).
  // Gleichstand entscheidet eine aus dem Startwert gemischte Reihenfolge der Gezogenen, nicht die Kennung:
  // die Kennungen sind nach Laendern vergeben, sonst kaemen bei Gleichstand fast nur Figuren eines Landes zu Wort.
  phase('Wortmeldungen')
  const mischen = prng(hash('redner|' + seed))
  const reihenfolge = ids.slice()
  for (let i = reihenfolge.length - 1; i > 0; i--) {
    const j = Math.floor(mischen() * (i + 1))
    const t = reihenfolge[i]; reihenfolge[i] = reihenfolge[j]; reihenfolge[j] = t
  }
  const rang = new Map(reihenfolge.map((id, i) => [id, i]))
  const platz = f => (rang.has(f.id) ? rang.get(f.id) : rang.size)
  const nachPlatz = (a, b) => platz(a) - platz(b) || String(a.id).localeCompare(String(b.id))
  const redenWollen = stimmung.filter(f => f.spricht)
  let redner = redenWollen
  if (redenWollen.length > maxRedner) {
    const kritiker = redenWollen.filter(f => f.interesse <= 3).sort(nachPlatz).slice(0, Math.min(5, Math.floor(maxRedner / 4)))
    const rest = redenWollen.filter(f => !kritiker.includes(f)).sort((a, b) => b.interesse - a.interesse || nachPlatz(a, b))
    redner = kritiker.concat(rest.slice(0, maxRedner - kritiker.length))
  }
  const worte = (await parallel(redner.map(f => () => agent(
    'Du bist ' + f.name + ' (' + f.id + ') aus der simulierten Welt von MSY Studio. Dein vollständiger Steckbrief steht in ' + datei(f.id) + ' (nur deinen Eintrag lesen).\n' +
    'Denkstil: ' + (f.denkstil === 'KI' ? 'nüchtern und systematisch wie eine KI, aber mit deinem Leben und deinen Interessen' : 'wie ein Mensch, aus dem Bauch heraus, mit deinen Launen und Vorurteilen') + '.\n' +
    'Dein erster Gedanke war: „' + f.erster_gedanke + '“\n\n' + MATERIAL + '\n\n' +
    'Du meldest dich im Meeting zu Wort. Sieh dir das Material so an, wie du es wirklich tun würdest, und sag dann deine Meinung in deinen eigenen Worten (aussage, 2–6 Sätze). Sei ehrlich: Wenn du es nicht verstehst oder nicht brauchst, sag das.\n' +
    'begruendung: ein kurzer Satz, warum du so denkst, aus deinem Leben (nicht die Aussage wiederholen).\n\n' + REGELN,
    { label: 'Wort ' + f.id + ' ' + f.name + zu, phase: 'Wortmeldungen', schema: WORT, model: 'sonnet', effort: 'medium' }
  )))).filter(Boolean)

  // 3. Diskussion
  phase('Diskussion')
  const steckbriefKurz = f => f.name + ' (' + f.id + ', ' + f.alter + ', ' + f.ort + ', ' + f.taetigkeit + ', ' + f.denkstil + ', spielt ' + f.spielt_solche_dinge + ')'
  const schweigen = stimmung.filter(f => !worte.some(w => w.id === f.id))
  const diskussion = await agent(
    'Du simulierst das Meeting einer Entwicklungsrunde von MSY Studio als Ganzes.\n' + MATERIAL + '\n\n' +
    'Wortmeldungen (wer redet):\n' + worte.map(w => { const f = stimmung.find(x => x.id === w.id); return '- ' + (f ? steckbriefKurz(f) : w.id) + ': „' + w.aussage + '“ (weil: ' + w.begruendung + ')' }).join('\n') + '\n\n' +
    'Stimmung der Schweigenden (' + schweigen.length + ' Personen): ' +
    schweigen.map(f => f.id + ' ' + f.alter + 'J Interesse ' + f.interesse + ' „' + f.erster_gedanke + '“ (weil: ' + f.begruendung + ')').join(' | ') + '\n\n' +
    'Spiele das Meeting realistisch durch: Wer reagiert auf wen, wer dominiert, wer wird überhört, welche Missverständnisse gibt es, wer ändert seine Meinung, was denkt die leise Mehrheit? Schreibe das Meeting nach ' + ord + '/diskussion.md (Ordner anlegen).\n\n' + REGELN,
    Object.assign({ label: 'Diskussion' + zu, phase: 'Diskussion', schema: DISKUSSION }, DISKUSSION_WAHL)
  )
  return { stimmung: stimmung, redenWollen: redenWollen, worte: worte, diskussion: diskussion, ord: ord }
}

// Kennzahlen deterministisch
function band(a) {
  if (a < 15) return 'unter 15'
  if (a <= 17) return '15–17'
  if (a <= 24) return '18–24'
  if (a <= 30) return '25–30'
  if (a <= 44) return '31–44'
  if (a <= 59) return '45–59'
  return '60+'
}
// Gruppen aus den Feldern des Steckbriefs: Lebenslage aus status (jede Figur genau einmal), Eltern quer dazu
const GRUPPEN = ['Schüler', 'Auszubildende und Studierende', 'Berufstätige', 'Eltern', 'Eltern mit Kindern unter 12', 'Rentner', 'Arbeitssuchende', 'Sonstige']
const LEBENSLAGE = { schule: 'Schüler', ausbildung: 'Auszubildende und Studierende', studium: 'Auszubildende und Studierende', erwerbstaetig: 'Berufstätige', rente: 'Rentner', arbeitslos: 'Arbeitssuchende' }
function gruppenVon(f) {
  const out = [LEBENSLAGE[String(f.status || '').toLowerCase()] || 'Sonstige']
  const klein = Array.isArray(f.kleine_kinder) && f.kleine_kinder.length > 0
  if (klein || (Array.isArray(f.kinder_ids) && f.kinder_ids.length > 0) || Number(f.kinder_ausserhalb) > 0) out.push('Eltern')
  if (klein) out.push('Eltern mit Kindern unter 12')
  return out
}
const r1 = x => Math.round(x * 10) / 10
function gruppiere(stimmung, feld) {
  const out = {}
  for (const f of stimmung) {
    const k = feld(f)
    if (!out[k]) out[k] = { n: 0, interesse_summe: 0, nutzen_ja: 0, nutzen_vielleicht: 0, redet: 0 }
    out[k].n++
    out[k].interesse_summe += f.interesse
    if (f.wuerde_nutzen === 'ja') out[k].nutzen_ja++
    if (f.wuerde_nutzen === 'vielleicht') out[k].nutzen_vielleicht++
    if (f.spricht) out[k].redet++
  }
  for (const k of Object.keys(out)) { out[k].interesse_mittel = r1(out[k].interesse_summe / out[k].n); delete out[k].interesse_summe }
  return out
}
function nachGruppen(stimmung, worte) {
  const wort = new Map(worte.map(w => [w.id, w]))
  const out = {}
  for (const g of GRUPPEN) out[g] = { n: 0, interesse_summe: 0, nutzen_ja: 0, nutzen_vielleicht: 0, nutzen_nein: 0, redet: 0, wortmeldungen: 0, nutzen10_summe: 0, ids: [], redner_ids: [] }
  for (const f of stimmung) for (const g of gruppenVon(f)) {
    const o = out[g]
    o.n++
    o.interesse_summe += f.interesse
    if (f.wuerde_nutzen === 'ja') o.nutzen_ja++
    else if (f.wuerde_nutzen === 'vielleicht') o.nutzen_vielleicht++
    else o.nutzen_nein++
    if (f.spricht) o.redet++
    o.ids.push(f.id)
    if (wort.has(f.id)) { o.wortmeldungen++; o.nutzen10_summe += wort.get(f.id).wuerde_nutzen_10; o.redner_ids.push(f.id) }
  }
  for (const g of GRUPPEN) {
    const o = out[g]
    o.interesse_mittel = o.n ? r1(o.interesse_summe / o.n) : null
    o.wortmeldungen_nutzen10_mittel = o.wortmeldungen ? r1(o.nutzen10_summe / o.wortmeldungen) : null
    delete o.interesse_summe; delete o.nutzen10_summe
  }
  return out
}
function zahlenVon(d) {
  const st = d.stimmung
  return {
    seed: seed, gezogen: ids.length, mit_stimmung: st.length, wollten_reden: d.redenWollen.length, haben_geredet: d.worte.length,
    bilder: { im_material: bilder.length, gezeigt: gezeigt.length, max: maxBilder },
    denkstil: { Mensch: st.filter(f => f.denkstil === 'Mensch').length, KI: st.filter(f => f.denkstil === 'KI').length },
    nach_alter: gruppiere(st, f => band(f.alter)),
    nach_spielgewohnheit: gruppiere(st, f => f.spielt_solche_dinge),
    nach_land: gruppiere(st, f => f.land),
    nach_denkstil: gruppiere(st, f => f.denkstil),
    nach_gruppen: nachGruppen(st, d.worte),
    wahrscheinliche_nutzer: st.filter(f => f.wuerde_nutzen === 'ja' && f.spielt_solche_dinge !== 'nie').map(f => f.id),
  }
}
// Vergleich zweier Durchgaenge mit denselben Figuren
function vergleiche(d1, d2, z1, z2) {
  const m2 = new Map(d2.stimmung.map(f => [f.id, f]))
  const paare = d1.stimmung.filter(f => m2.has(f.id)).map(f => [f, m2.get(f.id)])
  const n = paare.length
  const prozent = k => (n ? Math.round(k / n * 100) : null)
  const mittel = arr => (arr.length ? r1(arr.reduce((s, x) => s + x, 0) / arr.length) : null)
  const diff = paare.map(([a, b]) => Math.abs(a.interesse - b.interesse))
  const w1 = new Map(d1.worte.map(w => [w.id, w]))
  const w2 = new Map(d2.worte.map(w => [w.id, w]))
  const beide = Array.from(w1.keys()).filter(id => w2.has(id))
  const gruppen = {}
  for (const g of GRUPPEN) {
    const a = z1.nach_gruppen[g], b = z2.nach_gruppen[g]
    gruppen[g] = { n: [a.n, b.n], interesse_mittel: [a.interesse_mittel, b.interesse_mittel], nutzen_ja: [a.nutzen_ja, b.nutzen_ja], nutzen_nein: [a.nutzen_nein, b.nutzen_nein] }
  }
  const gegensatz = (a, b) => (a === 'ja' && b === 'nein') || (a === 'nein' && b === 'ja')
  const zaehleNutzen = (d, wert) => d.stimmung.filter(f => f.wuerde_nutzen === wert).length
  return {
    figuren_in_beiden: n,
    interesse_mittel: [mittel(d1.stimmung.map(f => f.interesse)), mittel(d2.stimmung.map(f => f.interesse))],
    interesse_abstand_je_figur_mittel: mittel(diff),
    interesse_hoechstens_1_auseinander_prozent: prozent(diff.filter(x => x <= 1).length),
    wuerde_nutzen_gleich_prozent: prozent(paare.filter(([a, b]) => a.wuerde_nutzen === b.wuerde_nutzen).length),
    wuerde_nutzen_ja_gegen_nein: paare.filter(([a, b]) => gegensatz(a.wuerde_nutzen, b.wuerde_nutzen)).length,
    wuerde_nutzen: {
      ja: [zaehleNutzen(d1, 'ja'), zaehleNutzen(d2, 'ja')],
      vielleicht: [zaehleNutzen(d1, 'vielleicht'), zaehleNutzen(d2, 'vielleicht')],
      nein: [zaehleNutzen(d1, 'nein'), zaehleNutzen(d2, 'nein')],
    },
    spricht_gleich_prozent: prozent(paare.filter(([a, b]) => a.spricht === b.spricht).length),
    redner: { in_beiden: beide.length, nur_durchgang_1: d1.worte.length - beide.length, nur_durchgang_2: d2.worte.length - beide.length },
    redner_in_beiden_nutzen10: beide.map(id => ({ id: id, d1: w1.get(id).wuerde_nutzen_10, d2: w2.get(id).wuerde_nutzen_10 })),
    wahrscheinliche_nutzer: { d1: z1.wahrscheinliche_nutzer.length, d2: z2.wahrscheinliche_nutzer.length, in_beiden: z1.wahrscheinliche_nutzer.filter(id => z2.wahrscheinliche_nutzer.includes(id)).length },
    nach_gruppen: gruppen,
    starke_abweichungen: paare.filter(([a, b]) => Math.abs(a.interesse - b.interesse) >= 3 || gegensatz(a.wuerde_nutzen, b.wuerde_nutzen))
      .map(([a, b]) => ({ id: a.id, interesse: [a.interesse, b.interesse], wuerde_nutzen: [a.wuerde_nutzen, b.wuerde_nutzen], begruendung: [a.begruendung, b.begruendung] })),
  }
}

const d1 = await durchgang(1)
const zahlen = zahlenVon(d1)
let d2 = null, zahlen2 = null, vergleich = null
if (wiederholen) {
  log('Wiederholen: zweiter Durchgang mit denselben ' + ids.length + ' Figuren')
  d2 = await durchgang(2)
  zahlen2 = zahlenVon(d2)
  vergleich = vergleiche(d1, d2, zahlen, zahlen2)
  log('Vergleich: Nutzungsabsicht gleich bei ' + vergleich.wuerde_nutzen_gleich_prozent + ' %, Interesse hoechstens 1 auseinander bei ' + vergleich.interesse_hoechstens_1_auseinander_prozent + ' %')
}

// 4. Bericht
phase('Bericht')
const roh = { thema: A.thema, frage: A.frage, produkt: produkt, zahlen: zahlen, stimmung: d1.stimmung, worte: d1.worte, diskussion: d1.diskussion }
if (wiederholen) { roh.durchgang_2 = { zahlen: zahlen2, stimmung: d2.stimmung, worte: d2.worte, diskussion: d2.diskussion }; roh.vergleich = vergleich }
const bericht = await agent(
  'Du wertest eine Entwicklungsrunde mit der simulierten Welt für die Projektleitung aus.\n' +
  'Rohdaten (JSON, vollständig):\n' + JSON.stringify(roh) + '\n\nDas Meeting steht in ' + A.ausgabe + '/diskussion.md' + (wiederholen ? ', das Meeting des zweiten Durchgangs in ' + d2.ord + '/diskussion.md' : '') + '.\n\n' +
  'Aufgaben:\n' +
  '1. Schreibe die Rohdaten unverändert als ' + A.ausgabe + '/rohdaten.json.\n' +
  '2. Schreibe ' + A.ausgabe + '/bericht.md in einfacher Sprache mit diesen Teilen:\n' +
  '   - Kopfzeile „SIMULATION: simulierte Figuren, keine echten Menschen“.\n' +
  '   - Wer im Raum war: Verteilung nach Alter, Land, Spielgewohnheit und Denkstil. Übernimm die Zahlen aus „zahlen“ genau so.\n' +
  '   - Die leise Mehrheit: Interesse und Nutzungsabsicht.\n' +
  '   - Wortmeldungen: wichtige Aussagen IMMER mit Herkunft (Name, ID, Alter, Lage, ob die Person das selbst nutzen würde) und mit ihrem Satz aus „begruendung“.\n' +
  '   - Nach Gruppen: eine Tabelle aus „zahlen.nach_gruppen“, Zahlen genau so übernehmen (Personen, Interesse im Mittel, würde nutzen ja/vielleicht/nein, Wortmeldungen). Lebenslage aus dem Steckbrief, jede Person genau einmal; Eltern und Eltern mit Kindern unter 12 sind quer dazu gezählt. Danach je Gruppe in ein bis zwei Sätzen, was sie sagt, mit Herkunft und Begründung (IDs stehen unter ids und redner_ids). Gruppen mit weniger als 5 Personen als zu klein kennzeichnen.\n' +
  '   - Gewichtung: Was sagen die wahrscheinlichen Nutzer (würden es nutzen und spielen oder nutzen so etwas), was sagen die anderen? Wo widersprechen sich die beiden Gruppen? Welche Meinung ist für die Entscheidung wirklich relevant, und warum?\n' +
  '   - Wer würde es nutzen: welche Alters- und Lebenslagen zeigen das meiste Interesse? Die Zielgruppe ergibt sich hier von selbst.\n' +
  (wiederholen ? '   - Wiederholung: Dieselbe Runde lief zweimal mit denselben Figuren (Durchgang 2 unter „durchgang_2“). Übernimm die Zahlen aus „vergleich“ genau so. Sag klar, wo beide Durchgänge übereinstimmen und wo nicht: Gesamtbild, Gruppen, Redner, die stärksten Abweichungen mit Herkunft und beiden Begründungen. Was in beiden Durchgängen herauskommt, ist belastbarer; was nur in einem auftaucht, kann Zufall der Simulation sein. Stützen sich Empfehlungen nur auf einen Durchgang, sag das.\n' : '') +
  '   - Empfehlungen an die Projektleitung, je mit „von wem“ und „wie relevant“.\n' +
  '   - Grenzen der Simulation.\n' +
  '   - „In 3 Sätzen“: einfache Sprache ohne Fachwörter, mit dem Hinweis, dass es simuliert ist.\n' +
  '   Jede Meinung, die du im Bericht nennst (Stimmung oder Wortmeldung), steht mit ihrem Satz aus „begruendung“ da.\n' +
  (A.projektablage ? '3. Schreibe bericht.md und rohdaten.json zusätzlich unverändert nach ' + A.projektablage + ' (Ordner anlegen).\n4. ' : '3. ') +
  'Gib die Kurzfassung strukturiert zurück (Feld fuer_gruender = die 3 Sätze).\n\n' + REGELN,
  Object.assign({ label: 'Bericht', phase: 'Bericht', schema: BERICHT }, BERICHT_WAHL)
)

const ergebnis = { seed: seed, ids: ids, zahlen: zahlen, diskussion: d1.diskussion, bericht: bericht }
if (wiederholen) { ergebnis.zahlen_2 = zahlen2; ergebnis.vergleich = vergleich }
return ergebnis
