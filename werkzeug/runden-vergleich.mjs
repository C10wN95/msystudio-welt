// Teil von MSY-Welt. Vergleicht zwei Entwicklungsrunden (zwei rohdaten.json) nebeneinander.
//
// Aufruf:
//   node werkzeug/runden-vergleich.mjs --a <rohdaten.json> --b <rohdaten.json> --ausgabe <ordner> [--namen "Idee A" "Idee B"]
//
// Schreibt <ausgabe>/vergleich.md und <ausgabe>/vergleich.html (eigenstaendig, ohne Netz).
// Nur Node-Bordmittel. Liest nur, schreibt nur in den Ausgabeordner.
//
// Inhalt:
//   1. Interesse und Nutzungsabsicht insgesamt und nach Alter (aus den Stimmungen aller Gezogenen)
//   2. was den Rednern am haeufigsten gefaellt und stoert (grobe Wortzaehlung ueber die Wortmeldungen)
//   3. Figuren, die in beiden Runden waren: wer seine Meinung geaendert hat
//
// Hinweis: Felder, die in alten Rohdaten fehlen (zum Beispiel eine Begruendung je Meinung), werden
// uebersprungen; das Werkzeug laeuft trotzdem. Ergebnisse sind Simulation: simulierte Meinungen, keine echten Menschen.

import fs from 'node:fs'
import path from 'node:path'

// ---------- Aufruf lesen ----------
function fehler(text) {
  console.error('runden-vergleich: ' + text)
  console.error('Aufruf: node runden-vergleich.mjs --a <rohdaten.json> --b <rohdaten.json> --ausgabe <ordner> [--namen "Idee A" "Idee B"]')
  process.exit(1)
}
function leseArgumente(argv) {
  const out = {}
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (!a.startsWith('--')) continue
    const werte = []
    while (i + 1 < argv.length && !argv[i + 1].startsWith('--')) werte.push(argv[++i])
    out[a.slice(2)] = werte
  }
  return out
}
const arg = leseArgumente(process.argv.slice(2))
if (!arg.a || !arg.a[0] || !arg.b || !arg.b[0] || !arg.ausgabe || !arg.ausgabe[0]) fehler('--a, --b und --ausgabe sind Pflicht.')
if (arg.namen && arg.namen.length !== 2) fehler('--namen braucht genau zwei Namen, zum Beispiel --namen "Idee A" "Idee B".')

function ladeRunde(pfad) {
  let roh
  try { roh = JSON.parse(fs.readFileSync(pfad, 'utf8').replace(/^\uFEFF/, '')) } catch (e) { fehler('Datei nicht lesbar oder kein JSON: ' + pfad + ' (' + e.message + ')') }
  if (!roh || typeof roh !== 'object' || !Array.isArray(roh.stimmung) || roh.stimmung.length === 0) fehler('Keine Stimmungen in ' + pfad + ': das ist keine rohdaten.json einer Entwicklungsrunde.')
  return {
    pfad,
    thema: String(roh.thema || ''),
    frage: String(roh.frage || ''),
    stimmung: roh.stimmung,
    worte: Array.isArray(roh.worte) ? roh.worte : [],
    diskussion: roh.diskussion && typeof roh.diskussion === 'object' ? roh.diskussion : {},
    seed: roh.zahlen && roh.zahlen.seed,
  }
}
const A = ladeRunde(arg.a[0])
const B = ladeRunde(arg.b[0])
const namen = arg.namen ? arg.namen : ['Runde A', 'Runde B']
A.name = namen[0]
B.name = namen[1]

// ---------- Hilfen ----------
const BAENDER = ['unter 15', '15–17', '18–24', '25–30', '31–44', '45–59', '60+']
function band(a) {
  if (a < 15) return 'unter 15'
  if (a <= 17) return '15–17'
  if (a <= 24) return '18–24'
  if (a <= 30) return '25–30'
  if (a <= 44) return '31–44'
  if (a <= 59) return '45–59'
  return '60+'
}
const rund1 = x => Math.round(x * 10) / 10
const prozent = (z, n) => (n ? Math.round(z / n * 100) + ' %' : '–')
const mittel = liste => (liste.length ? rund1(liste.reduce((s, x) => s + x, 0) / liste.length) : null)
const zeige = x => (x === null || x === undefined ? '–' : String(x).replace('.', ','))
const dez = x => (x === null || x === undefined ? '–' : x.toFixed(1).replace('.', ','))
// Mit Vorzeichen; dezimal = true zeigt eine Nachkommastelle (fuer Mittelwerte).
const vorzeichen = (d, dezimal) => (d === null ? '–' : (rund1(d) > 0 ? '+' : rund1(d) < 0 ? '−' : '±') + (dezimal ? dez(Math.abs(rund1(d))) : zeige(Math.abs(rund1(d)))))

function kennzahlen(figuren) {
  const n = figuren.length
  const zaehle = w => figuren.filter(f => f.wuerde_nutzen === w).length
  return {
    n,
    interesse: mittel(figuren.map(f => Number(f.interesse)).filter(Number.isFinite)),
    ja: zaehle('ja'), vielleicht: zaehle('vielleicht'), nein: zaehle('nein'),
    redet: figuren.filter(f => f.spricht).length,
  }
}
function nachAlter(runde) {
  const out = {}
  for (const b of BAENDER) out[b] = kennzahlen(runde.stimmung.filter(f => Number.isFinite(Number(f.alter)) && band(Number(f.alter)) === b))
  return out
}

// Wortzaehlung ueber die Wortmeldungen: je Person zaehlt ein Wort einmal.
const STOPP = new Set(('aber alle allem allen aller alles also andere anderen anderer auch dass dazu dein deine denn dann diese diesem diesen dieser dieses doch durch eine einem einen einer eines einfach einmal etwas euch haben habe hatte hier immer jede jeden jeder jedes jemand kann kein keine keinen keiner können machen macht manche mehr mein meine meiner mich muss müssen nicht nichts noch nur oder ohne sehr sein seine seiner sich sind soll sollen sonst über unter viel viele vielen wann warum was weil weit wenig wenn werden wie wieder will wird wirklich wissen wollen würde würden zwar zwei drei vier fünf mal schon gibt gibts geht gehen sein sagt sagen steht stehen finde finden ist sie sich sind wäre wären bei dem den der des die das und mit von für auf aus nach zum zur zum bis als wer wie wo im am an in zu es er man mir mich dir uns ihr ihre ihren ihrem ihrer'.split(' ')))
// Grobe Grundform: Umlaute vereinfachen, haeufige Endungen abschneiden (Auftrag, Auftraege und Auftraegen werden eins).
function stamm(w) {
  let s = w.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss')
  s = s.replace(/(en|er|es|em|e|n|s)$/, '')
  return s
}
function woerter(text) {
  return (String(text).match(/[\p{L}]+/gu) || []).filter(w => w.length >= 5 && !STOPP.has(w.toLowerCase()))
}
function haeufigkeiten(runde, feld) {
  const tabelle = new Map() // stamm -> { personen:Set, formen:Map, beispiel }
  for (const w of runde.worte) {
    const punkte = Array.isArray(w[feld]) ? w[feld] : []
    const gesehen = new Set()
    for (const punkt of punkte) {
      for (const wort of woerter(punkt)) {
        const k = stamm(wort)
        if (!k || k.length < 4) continue
        let e = tabelle.get(k)
        if (!e) { e = { personen: new Set(), formen: new Map(), beispiel: String(punkt) }; tabelle.set(k, e) }
        e.formen.set(wort, (e.formen.get(wort) || 0) + 1)
        if (!gesehen.has(k)) { gesehen.add(k); e.personen.add(w.id) }
      }
    }
  }
  const liste = [...tabelle.values()].map(e => {
    const form = [...e.formen.entries()].sort((a, b) => b[1] - a[1])[0][0]
    return { wort: form, anzahl: e.personen.size, beispiel: e.beispiel }
  })
  liste.sort((a, b) => b.anzahl - a.anzahl || a.wort.localeCompare(b.wort, 'de'))
  return liste.slice(0, 10)
}
function schneide(text, max) {
  const t = String(text).replace(/\s+/g, ' ').trim()
  return t.length > max ? t.slice(0, max - 1).trimEnd() + '…' : t
}

// Begruendung je Meinung: Feldname offen (Rohdaten werden gerade um dieses Feld ergaenzt); fehlt es, bleibt die Spalte leer.
function begruendung(...quellen) {
  for (const q of quellen) {
    if (!q || typeof q !== 'object') continue
    for (const k of Object.keys(q)) {
      if (/^begr(ue|ü)ndung/i.test(k) && typeof q[k] === 'string' && q[k].trim()) return q[k].trim()
    }
  }
  return ''
}
const nutzenWert = { nein: 0, vielleicht: 1, ja: 2 }
// Gehen Interesse und Nutzungsabsicht in verschiedene Richtungen, heisst das Urteil "gemischt".
function richtung(diInteresse, diNutzen) {
  const s = Math.sign(diInteresse), t = Math.sign(diNutzen)
  if (s * t < 0) return 'gemischt'
  return s + t > 0 ? 'positiver' : 'negativer'
}

// ---------- Auswertung ----------
const gesamtA = kennzahlen(A.stimmung)
const gesamtB = kennzahlen(B.stimmung)
const alterA = nachAlter(A)
const alterB = nachAlter(B)

const gefaelltA = haeufigkeiten(A, 'gefaellt'), gefaelltB = haeufigkeiten(B, 'gefaellt')
const stoertA = haeufigkeiten(A, 'stoert'), stoertB = haeufigkeiten(B, 'stoert')
const nutzen10A = mittel(A.worte.map(w => Number(w.wuerde_nutzen_10)).filter(Number.isFinite))
const nutzen10B = mittel(B.worte.map(w => Number(w.wuerde_nutzen_10)).filter(Number.isFinite))

const mapA = new Map(A.stimmung.map(f => [f.id, f]))
const gemeinsam = B.stimmung.filter(f => mapA.has(f.id)).sort((x, y) => String(x.id).localeCompare(String(y.id)))
const wortA = new Map(A.worte.map(w => [w.id, w]))
const wortB = new Map(B.worte.map(w => [w.id, w]))
function wechselText(runde, id) {
  const liste = Array.isArray(runde.diskussion.meinungswechsel) ? runde.diskussion.meinungswechsel : []
  const treffer = liste.filter(s => typeof s === 'string' && s.includes(id))
  return treffer.map(s => s.replace(/^[^:]*:\s*/, '')).join(' / ')
}
const wechsel = gemeinsam.map(fb => {
  const fa = mapA.get(fb.id)
  const di = Number(fb.interesse) - Number(fa.interesse)
  const nutzenGeaendert = fa.wuerde_nutzen !== fb.wuerde_nutzen
  const stark = Math.abs(di) >= 2 || Math.abs((nutzenWert[fb.wuerde_nutzen] ?? 0) - (nutzenWert[fa.wuerde_nutzen] ?? 0)) >= 2
  const geaendert = Math.abs(di) >= 2 || nutzenGeaendert
  const sprachA = !!fa.spricht, sprachB = !!fb.spricht
  return {
    id: fb.id, name: fb.name, alter: fb.alter, ort: fb.ort,
    ia: fa.interesse, ib: fb.interesse, di,
    na: fa.wuerde_nutzen, nb: fb.wuerde_nutzen,
    geaendert, stark,
    urteil: !geaendert ? 'gleich geblieben' : richtung(di, (nutzenWert[fb.wuerde_nutzen] ?? 0) - (nutzenWert[fa.wuerde_nutzen] ?? 0)) + (stark ? ' (deutlich)' : ''),
    gedankeA: fa.erster_gedanke || '', gedankeB: fb.erster_gedanke || '',
    redeA: sprachA, redeB: sprachB,
    grundA: begruendung(wortA.get(fb.id), fa), grundB: begruendung(wortB.get(fb.id), fb),
    wechselA: wechselText(A, fb.id), wechselB: wechselText(B, fb.id),
  }
})

// ---------- Berichtsmodell (einmal bauen, zweimal ausgeben) ----------
const abschnitte = []

abschnitte.push({
  titel: 'Wer im Raum war',
  absaetze: [
    A.name + ': ' + gesamtA.n + ' Figuren' + (A.seed !== undefined ? ' (Startwert ' + A.seed + ')' : '') + '. ' +
    B.name + ': ' + gesamtB.n + ' Figuren' + (B.seed !== undefined ? ' (Startwert ' + B.seed + ')' : '') + '. ' +
    'In beiden Runden saßen ' + gemeinsam.length + ' dieselben Figuren.',
    'Die Gruppen sind zufällig gezogen und verschieden zusammengesetzt. Unterschiede zwischen den Runden kommen deshalb zum Teil aus den Gruppen und nicht nur aus der Idee. Gruppen mit weniger als 5 Figuren sind mit „*“ markiert und kaum belastbar.',
  ],
})

const gesamtZeilen = [
  ['Figuren', String(gesamtA.n), String(gesamtB.n), vorzeichen(gesamtB.n - gesamtA.n)],
  ['Interesse im Mittel (0–10)', dez(gesamtA.interesse), dez(gesamtB.interesse), vorzeichen(gesamtA.interesse === null || gesamtB.interesse === null ? null : gesamtB.interesse - gesamtA.interesse, true)],
  ['Würde nutzen: ja', gesamtA.ja + ' (' + prozent(gesamtA.ja, gesamtA.n) + ')', gesamtB.ja + ' (' + prozent(gesamtB.ja, gesamtB.n) + ')', vorzeichen(Math.round(gesamtB.ja / gesamtB.n * 100) - Math.round(gesamtA.ja / gesamtA.n * 100)) + ' Punkte'],
  ['Würde nutzen: vielleicht', gesamtA.vielleicht + ' (' + prozent(gesamtA.vielleicht, gesamtA.n) + ')', gesamtB.vielleicht + ' (' + prozent(gesamtB.vielleicht, gesamtB.n) + ')', vorzeichen(Math.round(gesamtB.vielleicht / gesamtB.n * 100) - Math.round(gesamtA.vielleicht / gesamtA.n * 100)) + ' Punkte'],
  ['Würde nutzen: nein', gesamtA.nein + ' (' + prozent(gesamtA.nein, gesamtA.n) + ')', gesamtB.nein + ' (' + prozent(gesamtB.nein, gesamtB.n) + ')', vorzeichen(Math.round(gesamtB.nein / gesamtB.n * 100) - Math.round(gesamtA.nein / gesamtA.n * 100)) + ' Punkte'],
  ['Wollten reden', gesamtA.redet + ' (' + prozent(gesamtA.redet, gesamtA.n) + ')', gesamtB.redet + ' (' + prozent(gesamtB.redet, gesamtB.n) + ')', vorzeichen(Math.round(gesamtB.redet / gesamtB.n * 100) - Math.round(gesamtA.redet / gesamtA.n * 100)) + ' Punkte'],
  ['Nutzungsabsicht der Redner im Mittel (1–10)', dez(nutzen10A) + ' (' + A.worte.length + ' Redner)', dez(nutzen10B) + ' (' + B.worte.length + ' Redner)', vorzeichen(nutzen10A === null || nutzen10B === null ? null : nutzen10B - nutzen10A, true)],
]
abschnitte.push({
  titel: 'Interesse und Nutzungsabsicht insgesamt',
  absaetze: ['Alle Gezogenen, auch die Schweigenden. „Unterschied“ heißt: ' + B.name + ' minus ' + A.name + '.'],
  tabelle: { kopf: ['', A.name, B.name, 'Unterschied'], zeilen: gesamtZeilen },
})

const alterZeilen = []
for (const b of BAENDER) {
  const x = alterA[b], y = alterB[b]
  if (!x.n && !y.n) continue
  const marke = (k) => (k.n && k.n < 5 ? '*' : '')
  alterZeilen.push([
    b,
    x.n ? x.n + marke(x) : '0',
    x.n ? dez(x.interesse) : '–',
    x.n ? x.ja + ' / ' + x.vielleicht + ' / ' + x.nein : '–',
    y.n ? y.n + marke(y) : '0',
    y.n ? dez(y.interesse) : '–',
    y.n ? y.ja + ' / ' + y.vielleicht + ' / ' + y.nein : '–',
    x.n && y.n ? vorzeichen(y.interesse - x.interesse, true) : '–',
  ])
}
abschnitte.push({
  titel: 'Nach Alter',
  absaetze: ['„Nutzen“ zählt Figuren mit ja / vielleicht / nein. „Unterschied“ ist der Unterschied im mittleren Interesse (' + B.name + ' minus ' + A.name + ').'],
  tabelle: { kopf: ['Alter', A.name + ': Figuren', 'Interesse', 'Nutzen ja / vielleicht / nein', B.name + ': Figuren', 'Interesse', 'Nutzen ja / vielleicht / nein', 'Unterschied'], zeilen: alterZeilen },
})

function haeufigZeilen(la, lb) {
  const zeilen = []
  for (let i = 0; i < Math.max(la.length, lb.length, 1); i++) {
    const x = la[i], y = lb[i]
    zeilen.push([String(i + 1), x ? x.wort + ' (' + x.anzahl + ')' : '–', x ? schneide(x.beispiel, 110) : '', y ? y.wort + ' (' + y.anzahl + ')' : '–', y ? schneide(y.beispiel, 110) : ''])
  }
  return zeilen
}
const hatWorte = A.worte.length + B.worte.length > 0
if (hatWorte) {
  const kopfH = ['Platz', A.name + ': Wort (Redner)', 'Beispiel', B.name + ': Wort (Redner)', 'Beispiel']
  abschnitte.push({
    titel: 'Was den Rednern am häufigsten gefällt',
    absaetze: ['Grobe Wortzählung über die Wortmeldungen (' + A.worte.length + ' und ' + B.worte.length + ' Redner): Die Zahl gibt an, wie viele Redner das Wort in ihren Punkten nennen. Das zeigt Themen, keine Urteile; das Beispiel zeigt den Zusammenhang.'],
    tabelle: { kopf: kopfH, zeilen: haeufigZeilen(gefaelltA, gefaelltB) },
  })
  abschnitte.push({
    titel: 'Was den Rednern am häufigsten stört',
    absaetze: ['Gezählt wie oben, aus den Punkten unter „stört“.'],
    tabelle: { kopf: kopfH, zeilen: haeufigZeilen(stoertA, stoertB) },
  })
}

if (gemeinsam.length) {
  const geaendert = wechsel.filter(w => w.geaendert)
  const mitGrund = wechsel.some(w => w.grundA || w.grundB)
  const mitWechsel = wechsel.some(w => w.wechselA || w.wechselB)
  const kopf = ['Figur', 'Interesse ' + A.name, 'Interesse ' + B.name, 'Nutzen ' + A.name, 'Nutzen ' + B.name, 'Urteil']
  if (mitGrund) kopf.push('Begründung')
  if (mitWechsel) kopf.push('Im Meeting')
  const zeilen = wechsel.map(w => {
    const z = [
      w.name + ' (' + w.id + ', ' + w.alter + ')',
      String(w.ia), String(w.ib) + ' (' + vorzeichen(w.di) + ')', w.na, w.nb, w.urteil,
    ]
    if (mitGrund) z.push([w.grundA && A.name + ': ' + schneide(w.grundA, 160), w.grundB && B.name + ': ' + schneide(w.grundB, 160)].filter(Boolean).join(' | '))
    if (mitWechsel) z.push([w.wechselA && A.name + ': ' + schneide(w.wechselA, 160), w.wechselB && B.name + ': ' + schneide(w.wechselB, 160)].filter(Boolean).join(' | '))
    return z
  })
  abschnitte.push({
    titel: 'Wer in beiden Runden war: Meinung geändert?',
    absaetze: [
      gemeinsam.length + ' Figuren saßen in beiden Runden, bei ' + geaendert.length + ' hat sich die Meinung geändert. Als geändert gilt: das Interesse unterscheidet sich um mindestens 2 Punkte oder die Nutzungsabsicht (ja, vielleicht, nein) ist eine andere. „Deutlich“ heißt: mindestens 2 Punkte Interesse oder ein Sprung zwischen ja und nein.',
      'Die Runden fragen nach verschiedenen Ideen. Ein Unterschied ist darum eine Antwort auf die Idee, kein Beweis, dass die Person sich selbst geändert hat.' + (mitGrund ? '' : ' Eine Begründung je Meinung liegt in diesen Rohdaten nicht vor.'),
    ],
    tabelle: { kopf, zeilen },
  })
} else {
  abschnitte.push({ titel: 'Wer in beiden Runden war: Meinung geändert?', absaetze: ['Keine Figur saß in beiden Runden. Mit demselben Startwert (Seed) in beiden Runden säßen dieselben Figuren im Raum.'] })
}

const kopfzeile = 'SIMULATION: simulierte Figuren, keine echten Menschen'
const titel = 'Vergleich: ' + A.name + ' gegen ' + B.name
const quellen = [
  A.name + ': ' + (A.thema || 'ohne Thema') + ' (' + path.basename(path.dirname(path.resolve(A.pfad))) + ')',
  B.name + ': ' + (B.thema || 'ohne Thema') + ' (' + path.basename(path.dirname(path.resolve(B.pfad))) + ')',
]

// ---------- Markdown ----------
const mdZelle = t => String(t).replace(/\|/g, '/').replace(/\r?\n/g, ' ')
function mdTabelle(t) {
  const z = ['| ' + t.kopf.map(mdZelle).join(' | ') + ' |', '|' + t.kopf.map(() => '---').join('|') + '|']
  for (const r of t.zeilen) z.push('| ' + r.map(mdZelle).join(' | ') + ' |')
  return z.join('\n')
}
const md = ['# ' + titel, '', '**' + kopfzeile + '**', '', ...quellen.map(q => '- ' + q), '']
for (const a of abschnitte) {
  md.push('## ' + a.titel, '')
  for (const p of a.absaetze || []) md.push(p, '')
  if (a.tabelle) md.push(mdTabelle(a.tabelle), '')
}
md.push('## Grenzen', '', 'Das ist ein Vergleich simulierter Meinungen. Die Gruppen sind verschieden gezogen, die Wortzählung ist grob, und kleine Gruppen schwanken stark. Vor einer Entscheidung die Berichte der beiden Runden lesen und an echten Befunden prüfen.', '')

// ---------- HTML ----------
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
function htmlTabelle(t) {
  const kopf = '<tr>' + t.kopf.map(k => '<th>' + esc(k) + '</th>').join('') + '</tr>'
  const zeilen = t.zeilen.map(r => '<tr>' + r.map((c, i) => '<td' + (i === 0 ? ' class="erste"' : '') + '>' + esc(c) + '</td>').join('') + '</tr>').join('\n')
  return '<div class="breit"><table><thead>' + kopf + '</thead><tbody>\n' + zeilen + '\n</tbody></table></div>'
}
const html = [
  '<!doctype html>',
  '<html lang="de">',
  '<head>',
  '<meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1">',
  '<title>' + esc(titel) + '</title>',
  '<style>',
  ':root{--bg:#faf8f4;--text:#222;--leise:#666;--linie:#d8d2c6;--kopf:#ece6da;--hinweis:#f3e9c9}',
  '@media (prefers-color-scheme:dark){:root{--bg:#1c1b19;--text:#e8e4dc;--leise:#a8a296;--linie:#3b3832;--kopf:#2a2824;--hinweis:#3a3320}}',
  'body{margin:0;padding:24px 16px 48px;background:var(--bg);color:var(--text);font:16px/1.5 Georgia,"Times New Roman",serif}',
  'main{max-width:1100px;margin:0 auto}',
  'h1{font-size:1.6rem;margin:0 0 8px}h2{font-size:1.2rem;margin:32px 0 8px}',
  '.simulation{display:inline-block;background:var(--hinweis);padding:4px 10px;border:1px solid var(--linie);font:600 .85rem/1.4 Arial,sans-serif}',
  'ul.quellen{color:var(--leise);padding-left:20px}',
  'p{margin:8px 0;max-width:75ch}',
  '.breit{overflow-x:auto}',
  'table{border-collapse:collapse;width:100%;font:.9rem/1.4 Arial,sans-serif}',
  'th,td{border:1px solid var(--linie);padding:6px 8px;text-align:left;vertical-align:top}',
  'th{background:var(--kopf)}',
  'td.erste{font-weight:600}',
  '</style>',
  '</head>',
  '<body>',
  '<main>',
  '<h1>' + esc(titel) + '</h1>',
  '<p class="simulation">' + esc(kopfzeile) + '</p>',
  '<ul class="quellen">' + quellen.map(q => '<li>' + esc(q) + '</li>').join('') + '</ul>',
]
for (const a of abschnitte) {
  html.push('<h2>' + esc(a.titel) + '</h2>')
  for (const p of a.absaetze || []) html.push('<p>' + esc(p) + '</p>')
  if (a.tabelle) html.push(htmlTabelle(a.tabelle))
}
html.push('<h2>Grenzen</h2>', '<p>Das ist ein Vergleich simulierter Meinungen. Die Gruppen sind verschieden gezogen, die Wortzählung ist grob, und kleine Gruppen schwanken stark. Vor einer Entscheidung die Berichte der beiden Runden lesen und an echten Befunden prüfen.</p>', '</main>', '</body>', '</html>')

// ---------- Schreiben ----------
const ziel = path.resolve(arg.ausgabe[0])
fs.mkdirSync(ziel, { recursive: true })
fs.writeFileSync(path.join(ziel, 'vergleich.md'), md.join('\n'), 'utf8')
fs.writeFileSync(path.join(ziel, 'vergleich.html'), html.join('\n'), 'utf8')
console.log('Geschrieben: ' + path.join(ziel, 'vergleich.md') + ' und ' + path.join(ziel, 'vergleich.html'))
