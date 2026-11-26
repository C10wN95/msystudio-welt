# Vorlage: Einblick für die Bewohner

*English note below.*

Ein Einblick erklärt den Figuren der Welt in kurzer Form, worum es in einer Runde geht. Er ist das erste Stück Material, das eine Entwicklungsrunde oder eine Lebens-Simulation bekommt. Je kürzer und anschaulicher er ist, desto mehr reagieren die Figuren auf die Sache selbst und nicht auf den Text darüber.

## Regeln

- **Eine Seite.** Höchstens etwa 150 Wörter Text, ohne Wortliste.
- **Kurze Sätze, einfache Wörter.** Ein Gedanke je Satz. Keine Werbesprache, kein „revolutionär“, kein „einzigartig“.
- **Drei bis sechs Bilder.** Jedes Bild zeigt genau eine Sache. Die Bilder legt ihr als eigene Dateien neben den Einblick und gebt sie in `material` in der Reihenfolge mit, in der sie hier stehen. Die Workflows zeigen jedem Agenten höchstens `maxBilder` Bilder (erstes und letztes immer); wer mehr Bilder hat, stellt die wichtigsten an den Anfang und ans Ende.
- **Zu jedem Bild ein Satz,** was darauf zu sehen ist. So versteht die Figur das Bild auch dann, wenn es fehlt oder unklar ist.
- **Wortliste** mit allen Wörtern, die nicht jeder kennt. Höchstens acht Einträge, jeder in einem Satz erklärt.
- **Ehrlich:** Was noch nicht fertig ist, steht da. Was es kostet, steht da, wenn es etwas kostet.
- **Eine offene Frage am Ende,** keine Suggestivfrage („Wäre das nicht toll?“).
- **Nichts Echtes:** keine echten Personen, keine Daten echter Menschen, keine echten Betriebe oder Schulen als Schauplatz (siehe [CONTRIBUTING.md](../CONTRIBUTING.md)).

## Vorlage zum Ausfüllen

```markdown
# <Name der Sache in drei bis fünf Wörtern>

**Worum es geht:** <ein Satz: was ist das, für wen, wozu>

**So funktioniert es:**
1. <erster Schritt in einem Satz>
2. <zweiter Schritt>
3. <dritter Schritt>

**Bilder:**
- Bild 1 (`<dateiname>`): <was zu sehen ist, ein Satz>
- Bild 2 (`<dateiname>`): <…>
- Bild 3 (`<dateiname>`): <…>
<bis zu Bild 6>

**Was es kostet:** <Betrag oder „nichts“; was dafür nötig ist, z. B. ein Handy>

**Was noch nicht fertig ist:** <ein Satz oder „alles fertig“>

**Unsere Frage an euch:** <eine offene Frage>

**Wortliste:**
- **<Wort>:** <Erklärung in einem Satz>
```

## Ausgefülltes Beispiel (erfundenes Thema)

Das Thema ist erfunden und gehört zu keinem echten Angebot. Die Bilddateien gibt es nicht; sie zeigen nur, wie die Liste aussehen soll.

```markdown
# Das Leihregal im Hausflur

**Worum es geht:** Ein Regal im Hausflur, aus dem alle im Haus Werkzeug und Haushaltsgeräte ausleihen können, damit nicht jeder alles selbst kaufen muss.

**So funktioniert es:**
1. Wer etwas übrig hat, stellt es ins Regal und klebt einen Zettel mit seinem Vornamen daran.
2. Wer etwas braucht, nimmt es und trägt sich auf der Liste an der Regaltür ein.
3. Nach höchstens einer Woche kommt das Ding zurück ins Regal.

**Bilder:**
- Bild 1 (`leihregal-1-flur.png`): ein schmales Holzregal neben den Briefkästen im Hausflur.
- Bild 2 (`leihregal-2-faecher.png`): die Fächer mit Bohrmaschine, Leiter, Waffeleisen und Nähkasten.
- Bild 3 (`leihregal-3-liste.png`): die Liste an der Regaltür mit Spalten für Ding, Name und Datum.
- Bild 4 (`leihregal-4-zettel.png`): ein Zettel „Bohrmaschine, gehört Ayla, 3. Stock“.

**Was es kostet:** nichts. Das Regal stellt die Hausverwaltung, die Dinge bringen die Nachbarn.

**Was noch nicht fertig ist:** Wer haftet, wenn etwas kaputtgeht, ist noch offen.

**Unsere Frage an euch:** Würdet ihr etwas hineinstellen, etwas ausleihen oder beides, und was müsste anders sein, damit ihr mitmacht?

**Wortliste:**
- **Leihregal:** ein Regal, aus dem man Dinge mitnimmt und später zurückbringt, ohne zu bezahlen.
- **Hausverwaltung:** die Firma oder Person, die sich im Auftrag der Eigentümer um das Haus kümmert.
- **haften:** für einen Schaden geradestehen, also ihn bezahlen oder ersetzen.
```

## Mitgeben

```
material: ['<pfad>/einblick.md', '<pfad>/leihregal-1-flur.png', '<pfad>/leihregal-2-faecher.png',
           '<pfad>/leihregal-3-liste.png', '<pfad>/leihregal-4-zettel.png']
```

Der Einblick steht vorn, die Bilder folgen in derselben Reihenfolge wie in der Liste.

---

## English note

A one-page briefing ("Einblick") tells the figures what a round is about: at most about 150 words, short sentences, three to six images (each showing one thing, each with a one-sentence description, passed in `material` in the same order; agents see at most `maxBilder` images, first and last always included), a glossary of up to eight words, honest notes on cost and what is unfinished, and one open question. Nothing real: no real persons, no personal data, no real businesses or schools. The filled-in example above (a lending shelf in a stairwell) is invented.
