export const meta = {
  name: 'lebens-simulation',
  description: 'Lebens-Simulation mit der simulierten Welt von MSY Studio: Freundeskreise leben Wochen, treffen sich oder nicht, spielen das Produkt, etwas anderes oder gar nichts; ausgewaehlte Abende im Detail; wer spielt am meisten, Begruendung je Meinung, Ergebnis nach Gruppen',
  whenToUse: 'Statt oder vor echten Testabenden und um zu sehen, wer ein Produkt wirklich nutzt. Mit wiederholen: true leben dieselben Kreise die Wochen ein zweites Mal, und der Bericht zeigt, was in beiden Durchgaengen gleich herauskommt. args: {welt, produkt, version, material, materialText, verboten, wochen, kreise, abende, seed, start, ausgabe, projektablage, startbefehl, hinweis, minSpieler, maxSpieler, wochenOhneDateien, sparModell, sparEffort, spielleiterModell, spielleiterEffort, auswertungModell, auswertungEffort, beschreibenModell, beschreibenEffort, bilderBeschreiben, maxBilder, wiederholen}',
  phases: [
    { title: 'Kreise', detail: 'Freundeskreise aus der Welt ziehen' },
    { title: 'Wochen', detail: 'je Kreis die Wochen: Treffen, Tun, Spielen oder nicht' },
    { title: 'Abende', detail: 'ausgewaehlte Spieleabende im Detail (mit bilderBeschreiben vorher einmal alle Bilder beschreiben)' },
    { title: 'Auswertung', detail: 'wer spielt am meisten, warum nicht, was stattdessen, nach Gruppen, mit wiederholen Vergleich der Durchgaenge' },
  ],
}

// Teil von MSY-Welt (simulierte Welt von MSY Studio). Aufruf mit dem Workflow-Werkzeug von Claude Code:
//   Workflow({scriptPath: '<pfad>/werkzeug/lebens-simulation.js', args: {...}})
// Pflicht: welt (Ordner mit kreise.json und figuren-01.json usw.), produkt, version, ausgabe (Ordner fuer diesen Lauf).
// Wahlweise: wochen (4), kreise (8), abende (3), seed, start (wie das Produkt in die Welt kommt), material, materialText, verboten, hinweis,
//   projektablage (zweiter Ordner, z. B. im eigenen privaten Projekt, fuer Bericht und Rohdaten), startbefehl (Vorsatz fuer Rechenlaeufe der Agenten),
//   wochenOhneDateien (true: die Wochen sehen nur Text-Material, die Dateien, etwa viele Bilder, nur die Abende; spart Tokens),
//   sparModell (z. B. 'sonnet': Modell fuer Kreise ziehen und Wochen; Spielleiter und Auswertung haben eigene Optionen, siehe unten; spart Tokens),
//   sparEffort (z. B. 'medium': Denkaufwand fuer Kreise ziehen und Wochen),
//   spielleiterModell, spielleiterEffort (z. B. 'sonnet', 'medium': Modell und Denkaufwand der Spielleiter an den Abenden),
//   auswertungModell, auswertungEffort (Modell und Denkaufwand der Auswertung mit dem Bericht),
//   beschreibenModell, beschreibenEffort (Modell und Denkaufwand des Agenten, der mit bilderBeschreiben die Bilder beschreibt).
//     Ohne diese Angaben laufen Spielleiter, Auswertung und Bildbeschreibung wie bisher mit dem Modell der Sitzung. Die Figuren an den
//     Abenden laufen fest mit sonnet und medium. Ein schwaecheres Modell spart Tokens, kann aber Szenen und Bericht flacher machen;
//     Laeufe, die verglichen werden, mit denselben Einstellungen fahren.
//   maxBilder (Standard 12, kleinster Wert 1; 0 und kleinere Zahlen ergeben 1): So viele Bilder des Materials sieht jeder Agent der Wochen und jeder Spielleiter hoechstens.
//     Bilder sind Dateien in material mit der Endung png, jpg, jpeg, gif, webp oder bmp (Ordner werden nicht durchsucht). Sind es mehr,
//     werden sie gleichmaessig ueber die Liste verteilt ausgewaehlt (erstes und letztes Bild immer dabei); die Reihenfolge in material
//     zaehlt also. Jeder Agent oeffnet jedes Bild hoechstens einmal, gleich zu Beginn, und arbeitet danach mit seinen Notizen; die
//     Spielleiter nennen am Ende des Protokolls die geoeffneten Bilder. Andere Dateien des Materials sind nicht begrenzt.
//   bilderBeschreiben (true; Standard aus): Vor den Abenden beschreibt EIN Agent (Modell der Sitzung oder beschreibenModell) jedes Bild des Materials genau
//     einmal (alle, nicht nur die Auswahl nach maxBilder): sichtbare Texte woertlich, Knoepfe, Uhren, Zahlen, Aufbau, Lesbarkeit. Die
//     Beschreibung steht danach in <ausgabe>/bilder-beschreibung.md. Die Spielleiter lesen sie statt die Bilder anzusehen und oeffnen ein
//     Bild aus der Auswahl nur, wenn eine Szene ohne das Bild nicht zu beurteilen ist, jedes hoechstens einmal. Gibt es keinen Abend,
//     entfaellt die Beschreibung. Sinnvoll bei vielen Bildern (Dutzende Fotos oder Screenshots), vor allem mit mehreren Abenden und
//     zusammen mit wochenOhneDateien; bei wenigen Bildern spart es kaum etwas.
//     Achtung: maxBilder und bilderBeschreiben aendern die Wahrnehmung der Spielleiter. Laeufe, die miteinander verglichen oder an echten
//     Tests kalibriert werden, immer mit denselben Einstellungen fahren.
//   wiederholen (true; Standard aus): Dieselben gezogenen Kreise leben die Wochen ein zweites Mal (neue Wochen, neue Abende, dieselben
//     Figuren, dieselbe Bildbeschreibung). Das Skript zaehlt, wo beide Durchgaenge uebereinstimmen (wer gespielt hat, je Kreis, je Gruppe,
//     Spass, nochmal), der Bericht zeigt es. Durchgang 2 liegt unter <ausgabe>/durchgang-2/. Kostet fuer Wochen und Abende etwa das Doppelte.
// Immer dabei: Zu jeder Meinung nach einem Abend gibt die Figur einen kurzen Satz Begruendung (Feld begruendung), der Bericht nennt ihn
//   bei der Meinung. Ergebnis nach Gruppen (zahlen.nach_gruppen), im Skript gezaehlt aus den Feldern des Steckbriefs: Lebenslage aus
//   status (schule = Schueler, ausbildung und studium = Auszubildende und Studierende, erwerbstaetig = Berufstaetige, rente = Rentner,
//   arbeitslos = Arbeitssuchende, alles andere = Sonstige; jede Figur genau einmal), dazu quer Eltern (mindestens ein Kind in kinder_ids,
//   kleine_kinder oder kinder_ausserhalb, auch erwachsene Kinder) und Eltern mit Kindern unter 12 (kleine_kinder).
// Kosten: Viele grosse Fotos machen die Abende teuer; Fotos vorher verkleinern, maxBilder klein halten oder bilderBeschreiben nutzen.

const A = args || {}
if (!A.welt || !A.produkt || !A.version || !A.ausgabe) throw new Error('lebens-simulation braucht args.welt, args.produkt, args.version und args.ausgabe')
const WELT = String(A.welt).replace(/[\\/]+$/, '')
const wochen = Math.max(1, Math.min(12, A.wochen || 4))
const kreisAnzahl = Math.max(2, Math.min(16, A.kreise || 8))
const abendAnzahl = Math.max(0, Math.min(6, A.abende === undefined ? 3 : A.abende))
const minSpieler = A.minSpieler || 3
const maxSpieler = A.maxSpieler || 8
const material = Array.isArray(A.material) ? A.material : (A.material ? [A.material] : [])
const verboten = Array.isArray(A.verboten) ? A.verboten : (A.verboten ? [A.verboten] : [])
const SPAR = Object.assign({}, A.sparModell ? { model: A.sparModell } : {}, A.sparEffort ? { effort: A.sparEffort } : {})
// Modell und Denkaufwand je Agent waehlen; ohne Angabe bleibt es beim Modell der Sitzung
const wahl = (modell, effort) => Object.assign({}, modell ? { model: modell } : {}, effort ? { effort: effort } : {})
const SPIELLEITER = wahl(A.spielleiterModell, A.spielleiterEffort)
const AUSWERTUNG = wahl(A.auswertungModell, A.auswertungEffort)
const BESCHREIBEN = wahl(A.beschreibenModell, A.beschreibenEffort)
// maxBilder: ohne Angabe 12; jede Zahl unter 1 (auch 0) ergibt 1
const maxBilderZahl = Math.floor(Number(A.maxBilder))
const maxBilder = Math.max(1, Math.min(200, (A.maxBilder === undefined || A.maxBilder === null || A.maxBilder === '' || !Number.isFinite(maxBilderZahl)) ? 12 : maxBilderZahl))
const wiederholen = A.wiederholen === true
const IST_BILD = /\.(png|jpe?g|gif|webp|bmp)$/i
const bilder = material.filter(m => IST_BILD.test(m))
const ohneBilder = material.filter(m => !IST_BILD.test(m))
function bilderAuswahl(liste, max) {
  if (liste.length <= max) return liste.slice()
  if (max === 1) return [liste[0]]
  const out = []
  for (let i = 0; i < max; i++) out.push(liste[Math.round(i * (liste.length - 1) / (max - 1))])
  return out
}
const gezeigt = bilderAuswahl(bilder, maxBilder)
const BILDER_DATEI = A.ausgabe + '/bilder-beschreibung.md'
function hash(text) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}
const seed = typeof A.seed === 'number' ? A.seed : hash(A.produkt + '|' + A.version)
const start = A.start || 'Das Produkt verbreitet sich so, wie es das Material beschreibt. Wer es kennt und wie man es bekommt, ergibt sich aus dem Leben der Figuren. Niemand kennt es automatisch.'

const REGELN = 'Regeln:\n' +
  '- Dies ist eine SIMULATION von MSY Studio. Gesucht ist das echte Leben: Absagen, Müdigkeit, Streit, andere Pläne, Pannen, Langeweile und Lachen.\n' +
  '- Nichts committen. Nichts außerhalb von ' + A.ausgabe + (A.projektablage ? ' und ' + A.projektablage : '') + ' schreiben. Keine Dienste oder Live-Systeme anfassen. Kein eingebauter Browser, kein Chrome, kein file://.\n' +
  '- Lies nur das Material und die Welt-Dateien.' + (verboten.length ? ' AUSDRÜCKLICH VERBOTEN zu lesen: ' + verboten.join(', ') + '.' : '') + '\n' +
  '- Erfinde nichts, was das Produkt laut Material nicht kann. Was das Material nicht zeigt, ist unbekannt.' +
  (A.startbefehl ? '\n- Rechenläufe, auch kurze node- oder python-Prüfungen, nur über diesen Startbefehl: ' + A.startbefehl + ' <befehl>.' : '')
const BILD_REGEL = 'Sieh dir jedes dieser Bilder genau einmal an, gleich zu Beginn, in der Reihenfolge der Liste, und notiere dir in Stichworten, was du brauchst (Texte, Knöpfe, Abläufe). Danach öffnest du kein Bild mehr, auch nicht zum Nachsehen beim Schreiben, und keine anderen Bilder; arbeite mit deinen Notizen.' +
  (bilder.length > gezeigt.length ? ' Zum Material gehören weitere ' + (bilder.length - gezeigt.length) + ' Bilder, die du nicht siehst; was nur dort zu sehen wäre, ist unbekannt.' : '')
const MATERIAL = 'PRODUKT: ' + A.produkt + ', Version ' + A.version + '\n' +
  (ohneBilder.length ? 'MATERIAL (das, was Nutzer sehen; mit dem Read-Werkzeug ansehen):\n' + ohneBilder.map(m => '- ' + m).join('\n') + '\n' : '') +
  (gezeigt.length ? 'BILDER DES MATERIALS (das, was Nutzer sehen; mit dem Read-Werkzeug ansehen):\n' + gezeigt.map(m => '- ' + m).join('\n') + '\n' + BILD_REGEL + '\n' : '') +
  (material.length ? '' : 'Kein Datei-Material.') +
  (A.materialText ? '\nMATERIAL ALS TEXT:\n' + A.materialText : '') + (A.hinweis ? '\nHINWEIS: ' + A.hinweis : '')
const WOCHEN_MATERIAL = A.wochenOhneDateien
  ? 'PRODUKT: ' + A.produkt + ', Version ' + A.version + '\n' + (A.materialText ? 'MATERIAL ALS TEXT:\n' + A.materialText : 'Kein Material.') + (A.hinweis ? '\nHINWEIS: ' + A.hinweis : '') +
    (material.length ? '\nDie Dateien des Materials (etwa Fotos) sind nur für die Spielabende; öffne sie nicht.' : '')
  : MATERIAL

const MITGLIED = {
  type: 'object',
  properties: {
    id: { type: 'string' }, name: { type: 'string' }, alter: { type: 'integer' }, geschlecht: { type: 'string' },
    land: { type: 'string' }, ort: { type: 'string' }, taetigkeit: { type: 'string' }, denkstil: { type: 'string', enum: ['Mensch', 'KI'] },
    geraet: { type: 'string' }, status: { type: 'string' },
    kinder_ids: { type: 'array', items: { type: 'string' } }, kleine_kinder: { type: 'array', items: { type: 'integer' } }, kinder_ausserhalb: { type: 'integer', minimum: 0 },
    steckbrief: { type: 'string' },
  },
  required: ['id', 'name', 'alter', 'geschlecht', 'land', 'ort', 'taetigkeit', 'denkstil', 'geraet', 'status', 'kinder_ids', 'kleine_kinder', 'kinder_ausserhalb', 'steckbrief'],
}
const KREISE = {
  type: 'object',
  properties: {
    kreise: {
      type: 'array',
      items: {
        type: 'object',
        properties: { kreis: { type: 'string' }, art: { type: 'string' }, ort: { type: 'string' }, mitglieder: { type: 'array', items: MITGLIED } },
        required: ['kreis', 'art', 'ort', 'mitglieder'],
      },
    },
    ziehung: { type: 'string' },
  },
  required: ['kreise', 'ziehung'],
}
const TREFFEN = {
  type: 'object',
  properties: {
    woche: { type: 'integer' }, wann: { type: 'string' }, wo: { type: 'string' },
    wer: { type: 'array', items: { type: 'string' } },
    was_gemacht: { type: 'string' },
    produkt_gespielt: { type: 'boolean' },
    warum_nicht: { type: 'string' },
    stattdessen: { type: 'string' },
    dauer_min: { type: 'integer' },
    stimmung: { type: 'string' },
  },
  required: ['woche', 'wann', 'wo', 'wer', 'was_gemacht', 'produkt_gespielt', 'warum_nicht', 'stattdessen', 'dauer_min', 'stimmung'],
}
const WOCHEN = {
  type: 'object',
  properties: {
    kreis: { type: 'string' },
    kennt_produkt: { type: 'string' },
    treffen: { type: 'array', items: TREFFEN },
    ausgefallen: { type: 'array', items: { type: 'string' } },
    weitergesagt: { type: 'array', items: { type: 'string' } },
    fazit: { type: 'string' },
  },
  required: ['kreis', 'kennt_produkt', 'treffen', 'ausgefallen', 'weitergesagt', 'fazit'],
}
const SPIEL = {
  type: 'object',
  properties: {
    dauer_min: { type: 'integer' }, abgebrochen: { type: 'boolean' }, protokoll_datei: { type: 'string' },
    wichtige_momente: { type: 'array', items: { type: 'string' } }, luecken_im_material: { type: 'array', items: { type: 'string' } },
  },
  required: ['dauer_min', 'abgebrochen', 'protokoll_datei', 'wichtige_momente', 'luecken_im_material'],
}
const ERLEBEN = {
  type: 'object',
  properties: {
    id: { type: 'string' }, name: { type: 'string' },
    ziel_verstanden: { type: 'string', enum: ['ja', 'teils', 'nein'] }, wann_verstanden: { type: 'string' },
    verwirrt_bei: { type: 'array', items: { type: 'string' } }, langweilig_bei: { type: 'array', items: { type: 'string' } },
    gelacht_bei: { type: 'array', items: { type: 'string' } }, geaergert_bei: { type: 'array', items: { type: 'string' } },
    spass: { type: 'integer', minimum: 1, maximum: 10 }, nochmal: { type: 'string', enum: ['ja', 'vielleicht', 'nein'] },
    weiterempfehlen: { type: 'boolean' }, was_aendern: { type: 'string' }, zitat: { type: 'string' }, begruendung: { type: 'string' },
  },
  required: ['id', 'name', 'ziel_verstanden', 'wann_verstanden', 'verwirrt_bei', 'langweilig_bei', 'gelacht_bei', 'geaergert_bei', 'spass', 'nochmal', 'weiterempfehlen', 'was_aendern', 'zitat', 'begruendung'],
}
const BERICHT = {
  type: 'object',
  properties: {
    datei: { type: 'string' }, kurzfassung: { type: 'string' }, kernpunkte: { type: 'array', items: { type: 'string' } },
    empfehlungen: { type: 'array', items: { type: 'string' } }, wer_spielt_am_meisten: { type: 'string' }, fuer_gruender: { type: 'string' }, offen: { type: 'string' },
  },
  required: ['datei', 'kurzfassung', 'kernpunkte', 'empfehlungen', 'wer_spielt_am_meisten', 'fuer_gruender', 'offen'],
}
const BILDBESCHREIBUNG = {
  type: 'object',
  properties: {
    bilder_beschrieben: { type: 'integer', minimum: 0 },
    nicht_geoeffnet: { type: 'array', items: { type: 'string' } },
  },
  required: ['bilder_beschrieben', 'nicht_geoeffnet'],
}

// 1. Kreise ziehen (deterministisch per seed ueber ein kleines node-Skript); mit wiederholen leben dieselben Kreise zweimal
phase('Kreise')
const kreiseRes = await agent(
  'Ziehe ' + kreisAnzahl + ' Freundeskreise aus der simulierten Welt von MSY Studio: ' + WELT + '/kreise.json (Kreise mit Mitgliedern), Steckbriefe in ' + WELT + '/figuren-01.json bis figuren-10.json (F0001–F0100 in 01 usw.).\n' +
  'Die Ziehung muss wiederholbar sein. Nutze ein kleines node-Skript' + (A.startbefehl ? ' (über den Startbefehl ' + A.startbefehl + ')' : '') + ' mit dem Startwert ' + seed + ' (einfacher Zufallsgenerator wie mulberry32) und ziehe ohne Zurücklegen aus allen Kreisen.\n' +
  'Es gibt keine Zielgruppe: Ziehe aus ALLEN Kreisen, ob Familie, Schule, Arbeit, Verein, Nachbarschaft oder online. Kreise mit weniger als 2 Mitgliedern überspringen.\n' +
  'Gib je Kreis die Mitglieder mit den Feldern aus dem Steckbrief zurück und dazu den VOLLSTÄNDIGEN Steckbrief als Text (Feld steckbrief, unverändert). taetigkeit = Beruf oder Schule, geraet = Handy (Android/iPhone, Klasse). status, kinder_ids, kleine_kinder und kinder_ausserhalb genau aus dem Steckbrief; fehlt eines der Kinder-Felder, eine leere Liste oder 0. Notiere unter ziehung Startwert und Befehl.\n' +
  'Schreibe die Ziehung nach ' + A.ausgabe + '/kreise.md (Ordner anlegen).\n\n' + REGELN,
  Object.assign({ label: 'Kreise ziehen', phase: 'Kreise', schema: KREISE }, SPAR)
)
if (!kreiseRes || !kreiseRes.kreise || kreiseRes.kreise.length === 0) throw new Error('keine Kreise gezogen')
const kreise = kreiseRes.kreise
log('Kreise: ' + kreise.length + ' mit zusammen ' + kreise.reduce((s, k) => s + k.mitglieder.length, 0) + ' Figuren')

// Wahlweise (bilderBeschreiben): EIN Agent beschreibt vor dem ersten Abend jedes Bild genau einmal, die Spielleiter lesen dann diese Beschreibung.
// Laeuft hoechstens einmal je Lauf, auch mit wiederholen.
let ABEND_MATERIAL = MATERIAL
let bilderBeschrieben = null
let beschreibungErledigt = false
async function sorgeFuerBeschreibung(auswahl, zu) {
  if (!A.bilderBeschreiben || beschreibungErledigt) return
  if (!bilder.length) { beschreibungErledigt = true; log('Bilder: keine Bilddateien im Material, keine Beschreibung'); return }
  if (!auswahl.length) { log('Bilder' + zu + ': kein Abend, keine Beschreibung'); return }
  beschreibungErledigt = true
  const b = await agent(
    'Du bereitest die Spielabende einer Simulation von MSY Studio vor. Die Spielleiter sollen die Bilder des Materials nicht selbst ansehen, sondern deine Beschreibung lesen. Beschreibe deshalb jedes dieser ' + bilder.length + ' Bilder genau einmal.\n\n' +
    'PRODUKT: ' + A.produkt + ', Version ' + A.version + '\nBILDER (das, was Nutzer sehen):\n' + bilder.map(m => '- ' + m).join('\n') + '\n\n' +
    'So gehst du vor:\n' +
    '- Öffne jedes Bild genau einmal mit dem Read-Werkzeug, in der Reihenfolge der Liste. Andere Dateien liest du nicht.\n' +
    '- Je Bild ein Abschnitt mit dem Pfad wie in der Liste als Überschrift. Darin: alle sichtbaren Texte wörtlich in Anführungszeichen, Knöpfe und andere Bedienelemente, Uhren, Zähler und Zahlen, der Aufbau (was wo steht, Größen, Farben, Reihenfolge) und die Lesbarkeit (was klein, verdeckt, unscharf, abgeschnitten oder kontrastarm ist). Beschreibe nur, was zu sehen ist, ohne Urteil über das Produkt.\n' +
    '- Schreibe nach ' + BILDER_DATEI + ' (Ordner anlegen). Arbeite in Blöcken von höchstens 10 Bildern und hänge jeden Block gleich an die Datei an, ohne die ganze Datei neu zu schreiben.\n' +
    '- Gib zurück, wie viele Bilder du beschrieben hast und welche du nicht öffnen konntest (Pfad wie in der Liste).\n\n' + REGELN,
    Object.assign({ label: 'Bilder beschreiben (' + bilder.length + ')', phase: 'Abende', schema: BILDBESCHREIBUNG }, BESCHREIBEN)
  )
  const nicht = b && Array.isArray(b.nicht_geoeffnet) ? b.nicht_geoeffnet : []
  bilderBeschrieben = b ? b.bilder_beschrieben : 0
  if (bilderBeschrieben > 0) {
    ABEND_MATERIAL = 'PRODUKT: ' + A.produkt + ', Version ' + A.version + '\n' +
      (ohneBilder.length ? 'MATERIAL (das, was Nutzer sehen; mit dem Read-Werkzeug ansehen):\n' + ohneBilder.map(m => '- ' + m).join('\n') + '\n' : '') +
      'BILDER DES MATERIALS (das, was Nutzer sehen; beschrieben in ' + BILDER_DATEI + '):\n' + bilder.map(m => '- ' + m).join('\n') + '\n' +
      'Die Beschreibung enthält je Bild einen Abschnitt mit dem Pfad als Überschrift: sichtbare Texte wörtlich, Knöpfe, Uhren, Zahlen, Aufbau, Lesbarkeit. Lies sie vollständig, bei Bedarf in Abschnitten, statt die Bilder anzusehen. ' +
      'Öffne ein Bild nur, wenn eine Szene ohne das Bild nicht zu beurteilen ist, nur eines aus dieser Auswahl und jedes höchstens einmal: ' + gezeigt.join(', ') + '. Nenne geöffnete Bilder mit Grund am Ende des Protokolls.' +
      (nicht.length ? '\nNicht beschrieben, weil sie sich nicht öffnen ließen: ' + nicht.join(', ') : '') +
      (A.materialText ? '\nMATERIAL ALS TEXT:\n' + A.materialText : '') + (A.hinweis ? '\nHINWEIS: ' + A.hinweis : '')
    log('Bilder: ' + bilderBeschrieben + ' von ' + bilder.length + ' beschrieben in ' + BILDER_DATEI + (nicht.length ? ', nicht geöffnet: ' + nicht.join(', ') : ''))
  } else log('Bilder: Beschreibung fehlgeschlagen, die Spielleiter sehen die Auswahl der Bilder selbst (teurer)')
}

// Ein Durchgang: Wochen je Kreis, dann Abende im Detail. Durchgang 2 (wiederholen) nutzt dieselben Kreise.
async function durchgang(nr) {
  const ord = nr === 1 ? A.ausgabe : A.ausgabe + '/durchgang-2'
  const zu = nr === 1 ? '' : ' [D2]'

  // 2. Wochen je Kreis
  phase('Wochen')
  const leben = (await parallel(kreise.map(k => () => agent(
    'Du simulierst ' + wochen + ' Wochen im echten Leben dieses Freundeskreises aus der Welt von MSY Studio.\n' +
    'KREIS ' + k.kreis + ' (' + k.art + ', ' + k.ort + '). Mitglieder mit vollständigen Steckbriefen:\n' + k.mitglieder.map(m => '- ' + m.name + ' (' + m.id + '): ' + m.steckbrief).join('\n') + '\n\n' + WOCHEN_MATERIAL + '\n\nWIE DAS PRODUKT IN DIE WELT KOMMT: ' + start + '\n\n' +
    'Simuliere Woche für Woche:\n' +
    '- Wer hat wann Zeit (Arbeit, Schule, Familie, Kinder, Partner, Probleme, Geld, Erlaubnis, Laune)? Kommt ein Treffen zustande, wann und wo, und wer kommt?\n' +
    '- Was wird gemacht: essen, reden, ausgehen, Okey, UNO, FIFA, Werwolf, Mario Kart oder anderes, oder das Produkt? Nicht jedes Treffen wird ein Spieleabend.\n' +
    '- Wird das Produkt NICHT gespielt, halte den echten Grund fest: kennt es keiner, iPhone, kein Speicher, keine Lust, zu wenige Leute, zu kompliziert, lieber etwas anderes, Akku.\n' +
    '- Wird es gespielt: wer, wie lange, wie die Stimmung war, wer wieder will.\n' +
    '- Wem erzählen die Mitglieder davon (andere Kreise, Familie, online)?\n' +
    '- Halte dich an die Steckbriefe. Einsame Figuren treffen sich selten, gestresste sagen ab, Eltern haben Kinder im Blick.\n' +
    'Schreibe den Verlauf nach ' + ord + '/kreis-' + k.kreis + '-wochen.md (Ordner anlegen) und gib die Treffen strukturiert zurück (wer = IDs).\n\n' + REGELN,
    Object.assign({ label: 'Wochen ' + k.kreis + ' (' + k.art + ')' + zu, phase: 'Wochen', schema: WOCHEN }, SPAR)
  ).then(l => (l ? Object.assign({}, l, { kreis: k.kreis }) : null))))).filter(Boolean)
  // Kreis-Kennung aus der Ziehung, nicht aus der Antwort des Agenten (die war auch schon ein langer Text, dann fanden die Abende ihre Spieler nicht)
  const alleTreffen = [].concat(...leben.map(l => l.treffen.map(t => Object.assign({}, t, { kreis: l.kreis }))))
  log('Wochen' + zu + ': ' + alleTreffen.length + ' Treffen, davon ' + alleTreffen.filter(t => t.produkt_gespielt).length + ' mit dem Produkt')

  // 3. Abende im Detail: je Kreis hoechstens einer, bis zur Grenze
  phase('Abende')
  const gespielt = alleTreffen.filter(t => t.produkt_gespielt && t.wer.length >= minSpieler && t.wer.length <= maxSpieler)
  const auswahl = []
  for (const t of gespielt) { if (auswahl.length < abendAnzahl && !auswahl.some(a => a.kreis === t.kreis)) auswahl.push(t) }
  await sorgeFuerBeschreibung(auswahl, zu)
  const abende = (await pipeline(
    auswahl,
    (_, t, i) => {
      const k = kreise.find(x => x.kreis === t.kreis)
      const spieler = k ? k.mitglieder.filter(m => t.wer.includes(m.id)) : []
      return agent(
        'Du bist der Spielleiter einer Simulation von MSY Studio. Spiele diesen Abend mit dem Produkt durch.\n\n' + ABEND_MATERIAL + '\n\n' +
        'KREIS ' + t.kreis + ', Woche ' + t.woche + ', ' + t.wann + ', ' + t.wo + '. Stimmung vorher: ' + t.stimmung + '.\nSpieler (vollständige Steckbriefe):\n' + spieler.map(m => '- ' + m.name + ' (' + m.id + '): ' + m.steckbrief).join('\n') + '\n\n' +
        'So spielst du:\n' +
        '- Halte dich streng an Regeln, Abläufe, Texte und Bildschirme aus dem Material. Wo es etwas offen lässt, entscheide schlicht und schreib es unter luecken_im_material.\n' +
        '- Die Spieler handeln nach ihren Steckbriefen: Ungeduldige tippen weiter, wer Anleitungen überspringt, versteht später oder nie. Wer Bluffen hasst, blufft schlecht. Müde oder abgelenkte Spieler verpassen Dinge. Es wird geredet, gescherzt, gestritten und aufs eigene Handy geschaut.\n' +
        '- Schreibe das Protokoll nach ' + ord + '/abend-' + (i + 1) + '-protokoll.md (Ordner anlegen). Die erste Runde Schritt für Schritt mit Uhrzeit, danach bis zum Ende zusammengefasst, mit jedem besonderen Moment. Bricht die Gruppe realistisch ab, dann bricht sie ab.' +
        (gezeigt.length && ABEND_MATERIAL === MATERIAL ?' Nenne am Ende des Protokolls die Bilder, die du geöffnet hast.' : '') + '\n\n' + REGELN,
        Object.assign({ label: 'Abend ' + (i + 1) + ' (' + t.kreis + '): Spielleiter' + zu, phase: 'Abende', schema: SPIEL }, SPIELLEITER)
      ).then(s => ({ t: t, spieler: spieler, spiel: s, nr: i + 1 }))
    },
    (prev) => {
      if (!prev || !prev.spiel) return null
      const proto = prev.spiel.protokoll_datei || (ord + '/abend-' + prev.nr + '-protokoll.md')
      return parallel(prev.spieler.map(m => () => agent(
        'Du bist ' + m.name + ' (' + m.id + ') aus der simulierten Welt von MSY Studio. Denkstil: ' + (m.denkstil === 'KI' ? 'nüchtern und systematisch wie eine KI' : 'wie ein Mensch, aus dem Bauch heraus') + '.\nDein Steckbrief (JSON):\n' + m.steckbrief + '\n\n' +
        'Du hast gerade diesen Abend erlebt: ' + proto + '. Lies das Protokoll, behalte aber nur, was du als diese Person mitbekommen hättest.\n' +
        'Erzähle ehrlich aus deiner Sicht: Hast du das Ziel verstanden, und wann? Wo warst du verwirrt, gelangweilt oder verärgert, wo hast du gelacht? Wie viel Spaß hattest du (1–10)? Würdest du nochmal spielen? Würdest du es empfehlen? Das zitat wörtlich, wie du es nach dem Spiel sagst.\n' +
        'begruendung: ein kurzer Satz, warum du so über den Abend denkst, aus deinem Leben (nicht das Zitat wiederholen).\n\n' + REGELN,
        { label: 'Abend ' + prev.nr + ': ' + m.name + zu, phase: 'Abende', schema: ERLEBEN, model: 'sonnet', effort: 'medium' }
      ))).then(e => Object.assign({}, prev, { erleben: e.filter(Boolean) }))
    }
  )).filter(Boolean)
  return { leben: leben, alleTreffen: alleTreffen, abende: abende, ord: ord }
}

// Kennzahlen deterministisch
const figur = {}
for (const k of kreise) for (const m of k.mitglieder) figur[m.id] = m
function band(a) {
  if (a < 15) return 'unter 15'
  if (a <= 17) return '15–17'
  if (a <= 24) return '18–24'
  if (a <= 30) return '25–30'
  if (a <= 44) return '31–44'
  if (a <= 59) return '45–59'
  return '60+'
}
// Gruppen aus den Feldern des Steckbriefs (zuerst aus dem Steckbrief-Text, sonst aus den Feldern der Ziehung)
const GRUPPEN = ['Schüler', 'Auszubildende und Studierende', 'Berufstätige', 'Eltern', 'Eltern mit Kindern unter 12', 'Rentner', 'Arbeitssuchende', 'Sonstige']
const LEBENSLAGE = { schule: 'Schüler', ausbildung: 'Auszubildende und Studierende', studium: 'Auszubildende und Studierende', erwerbstaetig: 'Berufstätige', rente: 'Rentner', arbeitslos: 'Arbeitssuchende' }
function figurDaten(m) {
  let s = null
  try { s = typeof m.steckbrief === 'string' ? JSON.parse(m.steckbrief) : null } catch (e) { s = null }
  return (s && typeof s === 'object' && typeof s.status === 'string') ? s : m
}
function gruppenVon(m) {
  const f = figurDaten(m)
  const out = [LEBENSLAGE[String(f.status || '').toLowerCase()] || 'Sonstige']
  const klein = Array.isArray(f.kleine_kinder) && f.kleine_kinder.length > 0
  if (klein || (Array.isArray(f.kinder_ids) && f.kinder_ids.length > 0) || Number(f.kinder_ausserhalb) > 0) out.push('Eltern')
  if (klein) out.push('Eltern mit Kindern unter 12')
  return out
}
const gruppenJeFigur = {}
for (const id of Object.keys(figur)) gruppenJeFigur[id] = gruppenVon(figur[id])
const r1 = x => Math.round(x * 10) / 10
const zaehle = (arr) => { const o = {}; for (const x of arr) if (x) o[x] = (o[x] || 0) + 1; return o }
function spieleVon(alleTreffen) {
  const spiele = {}
  for (const t of alleTreffen) if (t.produkt_gespielt) for (const id of t.wer) spiele[id] = (spiele[id] || 0) + 1
  return spiele
}
function nachGruppen(spiele, alleErleben) {
  const out = {}
  for (const g of GRUPPEN) out[g] = { figuren: 0, haben_gespielt: 0, treffen_mit_produkt_summe: 0, im_abend_erlebt: 0, spass_summe: 0, nochmal: { ja: 0, vielleicht: 0, nein: 0 }, weiterempfehlen: 0, ids: [], erlebt_ids: [] }
  for (const id of Object.keys(figur)) for (const g of gruppenJeFigur[id]) {
    const o = out[g]
    o.figuren++
    o.ids.push(id)
    if (spiele[id]) { o.haben_gespielt++; o.treffen_mit_produkt_summe += spiele[id] }
  }
  for (const e of alleErleben) for (const g of (gruppenJeFigur[e.id] || ['Sonstige'])) {
    const o = out[g]
    o.im_abend_erlebt++
    o.spass_summe += e.spass
    if (o.nochmal[e.nochmal] !== undefined) o.nochmal[e.nochmal]++
    if (e.weiterempfehlen) o.weiterempfehlen++
    if (!o.erlebt_ids.includes(e.id)) o.erlebt_ids.push(e.id)
  }
  for (const g of GRUPPEN) { const o = out[g]; o.spass_mittel = o.im_abend_erlebt ? r1(o.spass_summe / o.im_abend_erlebt) : null; delete o.spass_summe }
  return out
}
function zahlenVon(d) {
  const spiele = spieleVon(d.alleTreffen)
  const nachAlter = {}
  for (const id of Object.keys(figur)) {
    const b = band(figur[id].alter)
    if (!nachAlter[b]) nachAlter[b] = { figuren: 0, haben_gespielt: 0, abende_summe: 0 }
    nachAlter[b].figuren++
    if (spiele[id]) { nachAlter[b].haben_gespielt++; nachAlter[b].abende_summe += spiele[id] }
  }
  const alleErleben = [].concat(...d.abende.map(a => a.erleben || []))
  const z = {
    seed: seed, wochen: wochen, kreise: kreise.length, figuren: Object.keys(figur).length,
    treffen: d.alleTreffen.length, treffen_mit_produkt: d.alleTreffen.filter(t => t.produkt_gespielt).length,
    figuren_die_gespielt_haben: Object.keys(spiele).length,
    nach_alter: nachAlter,
    nach_gruppen: nachGruppen(spiele, alleErleben),
    gruende_nicht_gespielt: zaehle(d.alleTreffen.filter(t => !t.produkt_gespielt).map(t => t.warum_nicht)),
    stattdessen: zaehle(d.alleTreffen.filter(t => !t.produkt_gespielt).map(t => t.stattdessen)),
    abende_im_detail: d.abende.length,
    spass_mittel: alleErleben.length ? r1(alleErleben.reduce((s, e) => s + e.spass, 0) / alleErleben.length) : null,
    ziel_verstanden: zaehle(alleErleben.map(e => e.ziel_verstanden)),
    nochmal: zaehle(alleErleben.map(e => e.nochmal)),
    bilder: { im_material: bilder.length, gezeigt: gezeigt.length, max: maxBilder },
  }
  if (bilderBeschrieben !== null) z.bilder_beschrieben = bilderBeschrieben
  return z
}
// Vergleich zweier Durchgaenge mit denselben Kreisen
function vergleiche(d1, d2, z1, z2) {
  const s1 = spieleVon(d1.alleTreffen), s2 = spieleVon(d2.alleTreffen)
  const alle = Object.keys(figur)
  const n = alle.length
  const prozent = k => (n ? Math.round(k / n * 100) : null)
  const beide = alle.filter(id => s1[id] && s2[id]).length
  const keiner = alle.filter(id => !s1[id] && !s2[id]).length
  const jeKreis = kreise.map(k => {
    const t1 = d1.alleTreffen.filter(t => t.kreis === k.kreis), t2 = d2.alleTreffen.filter(t => t.kreis === k.kreis)
    return { kreis: k.kreis, art: k.art, treffen: [t1.length, t2.length], mit_produkt: [t1.filter(t => t.produkt_gespielt).length, t2.filter(t => t.produkt_gespielt).length] }
  })
  const gruppen = {}
  for (const g of GRUPPEN) {
    const a = z1.nach_gruppen[g], b = z2.nach_gruppen[g]
    gruppen[g] = { figuren: a.figuren, haben_gespielt: [a.haben_gespielt, b.haben_gespielt], spass_mittel: [a.spass_mittel, b.spass_mittel] }
  }
  const top = o => Object.entries(o).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).slice(0, 5)
  const e1 = new Map([].concat(...d1.abende.map(a => a.erleben || [])).map(e => [e.id, e]))
  const e2 = new Map([].concat(...d2.abende.map(a => a.erleben || [])).map(e => [e.id, e]))
  return {
    figuren: n,
    treffen: [z1.treffen, z2.treffen],
    treffen_mit_produkt: [z1.treffen_mit_produkt, z2.treffen_mit_produkt],
    figuren_die_gespielt_haben: [z1.figuren_die_gespielt_haben, z2.figuren_die_gespielt_haben],
    gespielt_in_beiden: beide,
    gespielt_nur_durchgang_1: alle.filter(id => s1[id] && !s2[id]).length,
    gespielt_nur_durchgang_2: alle.filter(id => !s1[id] && s2[id]).length,
    gespielt_ja_nein_gleich_prozent: prozent(beide + keiner),
    je_kreis: jeKreis,
    kreise_gleich: jeKreis.filter(k => (k.mit_produkt[0] > 0) === (k.mit_produkt[1] > 0)).length,
    nach_gruppen: gruppen,
    abende_im_detail: [z1.abende_im_detail, z2.abende_im_detail],
    spass_mittel: [z1.spass_mittel, z2.spass_mittel],
    ziel_verstanden: [z1.ziel_verstanden, z2.ziel_verstanden],
    nochmal: [z1.nochmal, z2.nochmal],
    gruende_nicht_gespielt_haeufigste: [top(z1.gruende_nicht_gespielt), top(z2.gruende_nicht_gespielt)],
    erlebt_in_beiden: Array.from(e1.keys()).filter(id => e2.has(id)).map(id => ({ id: id, spass: [e1.get(id).spass, e2.get(id).spass], nochmal: [e1.get(id).nochmal, e2.get(id).nochmal], begruendung: [e1.get(id).begruendung, e2.get(id).begruendung] })),
  }
}

const d1 = await durchgang(1)
let d2 = null, zahlen2 = null, vergleich = null
if (wiederholen) {
  log('Wiederholen: zweiter Durchgang mit denselben ' + kreise.length + ' Kreisen')
  d2 = await durchgang(2)
}
const zahlen = zahlenVon(d1)
if (wiederholen) {
  zahlen2 = zahlenVon(d2)
  vergleich = vergleiche(d1, d2, zahlen, zahlen2)
  log('Vergleich: gespielt ja oder nein gleich bei ' + vergleich.gespielt_ja_nein_gleich_prozent + ' % der Figuren, ' + vergleich.kreise_gleich + ' von ' + kreise.length + ' Kreisen gleich')
}

// 4. Auswertung
phase('Auswertung')
const abendeRoh = d => d.abende.map(a => ({ nr: a.nr, kreis: a.t.kreis, spiel: a.spiel, erleben: a.erleben }))
const roh = {
  produkt: A.produkt, version: A.version, start: start, zahlen: zahlen,
  kreise: kreise.map(k => ({ kreis: k.kreis, art: k.art, ort: k.ort, mitglieder: k.mitglieder.map(m => ({ id: m.id, name: m.name, alter: m.alter, land: m.land, taetigkeit: m.taetigkeit, denkstil: m.denkstil, geraet: m.geraet, gruppen: gruppenJeFigur[m.id] })) })),
  leben: d1.leben, abende: abendeRoh(d1),
}
if (wiederholen) { roh.durchgang_2 = { zahlen: zahlen2, leben: d2.leben, abende: abendeRoh(d2) }; roh.vergleich = vergleich }
const bericht = await agent(
  'Du wertest eine Lebens-Simulation mit der simulierten Welt für die Projektleitung aus.\nRohdaten (JSON, vollständig):\n' + JSON.stringify(roh) + '\n\n' +
  'Die Verläufe liegen unter ' + A.ausgabe + '/kreis-*-wochen.md, die Abende unter ' + A.ausgabe + '/abend-*-protokoll.md' + (wiederholen ? ', die des zweiten Durchgangs unter ' + d2.ord + '/' : '') + '.\n' +
  'Aufgaben:\n' +
  '1. Schreibe die Rohdaten unverändert als ' + A.ausgabe + '/rohdaten.json.\n' +
  '2. Schreibe ' + A.ausgabe + '/bericht.md in einfacher Sprache mit diesen Teilen:\n' +
  '   - Kopfzeile „SIMULATION: simulierte Figuren, keine echten Menschen“.\n' +
  '   - Kennzahlen: Übernimm die Zahlen aus „zahlen“ genau so.\n' +
  '   - Wer spielt am meisten: nach Alter, Lebenslage, Land, Gerät und Spielgewohnheit. Daraus ergibt sich, wer die echte Zielgruppe ist.\n' +
  '   - Nach Gruppen: eine Tabelle aus „zahlen.nach_gruppen“, Zahlen genau so übernehmen (Figuren, haben gespielt, im Abend erlebt, Spaß im Mittel, nochmal ja/vielleicht/nein). Lebenslage aus dem Steckbrief, jede Figur genau einmal; Eltern und Eltern mit Kindern unter 12 sind quer dazu gezählt. Danach je Gruppe in ein bis zwei Sätzen, was sie erlebt und sagt, mit Herkunft und Begründung (IDs stehen unter ids und erlebt_ids). Gruppen mit weniger als 5 Figuren als zu klein kennzeichnen.\n' +
  '   - Warum nicht gespielt wurde: nach Häufigkeit geordnet, mit Beispielen und Herkunft.\n' +
  '   - Was stattdessen gespielt oder gemacht wurde: die echte Konkurrenz im Alltag.\n' +
  '   - Die Abende im Detail: Verstehen, Spaß, Langeweile, Ärger, nochmal spielen. Jede Meinung mit Herkunft und ihrem Satz aus „begruendung“.\n' +
  '   - Weitererzählen: Verbreitet sich das Produkt von selbst?\n' +
  (wiederholen ? '   - Wiederholung: Dieselben Kreise haben die Wochen zweimal gelebt (Durchgang 2 unter „durchgang_2“). Übernimm die Zahlen aus „vergleich“ genau so. Sag klar, wo beide Durchgänge übereinstimmen und wo nicht: wer gespielt hat, je Kreis, je Gruppe, Spaß und nochmal, die häufigsten Gründe, und bei Figuren, die in beiden Abenden waren, beide Begründungen. Was in beiden Durchgängen herauskommt, ist belastbarer; was nur in einem auftaucht, kann Zufall der Simulation sein. Stützen sich Empfehlungen nur auf einen Durchgang, sag das.\n' : '') +
  '   - Empfehlungen an die Projektleitung, je mit „von wem“ und „wie relevant“.\n' +
  '   - Grenzen der Simulation.\n' +
  '   - „In 3 Sätzen“: einfache Sprache ohne Fachwörter, mit dem Hinweis, dass es simuliert ist.\n' +
  (A.projektablage ? '3. Schreibe bericht.md und rohdaten.json zusätzlich unverändert nach ' + A.projektablage + ' (Ordner anlegen).\n4. ' : '3. ') +
  'Gib die Kurzfassung strukturiert zurück (Feld fuer_gruender = die 3 Sätze).\n\n' + REGELN,
  Object.assign({ label: 'Auswertung', phase: 'Auswertung', schema: BERICHT }, AUSWERTUNG)
)

const ergebnis = { seed: seed, zahlen: zahlen, bericht: bericht }
if (wiederholen) { ergebnis.zahlen_2 = zahlen2; ergebnis.vergleich = vergleich }
return ergebnis
