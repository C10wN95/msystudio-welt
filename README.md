Deutsch · [English](#english-summary) · [Türkçe](README.tr.md)

# MSY-Welt: eine simulierte Welt mit 1000 Figuren

> **Die MSY-Welt zeigt dir vor dem Bauen, wie ganz unterschiedliche Leute auf deine Idee reagieren könnten.**
>
> *Before you build, MSY-Welt shows you how very different people might react to your idea.*
>
> *MSY-Welt, üretmeye başlamadan önce birbirinden çok farklı insanların fikrine nasıl tepki verebileceğini sana gösterir.*

*English summary below.*

Die MSY-Welt ist eine **erfundene Welt mit 1000 Figuren**, die wie echte Menschen leben. Jede Figur hat Beruf oder Schule, Familie (manche sind miteinander verheiratet, manche haben Kinder), Freunde, Sorgen und Probleme, freie Zeiten, ein Handy und eigene Gewohnheiten beim Spielen und im Netz. Die Figuren kommen aus Deutschland, der Türkei und vielen anderen Ländern. 70 % entscheiden aus dem Bauch heraus wie die meisten Menschen, 30 % denken nüchtern und systematisch wie eine KI. Es gibt **keine Zielgruppen**: Wer sich wofür interessiert, ergibt sich aus dem Leben der Figuren.

Gebaut hat sie [MSY Studio](https://web.msystudio.com). Sie ist offen, damit andere sie nutzen und mitentwickeln können. Was wann geändert wurde und warum, steht in [CHANGELOG.md](CHANGELOG.md).

## Wozu

Bevor man etwas baut, das Menschen erleben (ein Spiel, eine App, eine Webseite, ein Logo, eine Folge), will man wissen, wie unterschiedliche Leute darauf reagieren. Die Welt liefert dafür zwei Verfahren als Workflows für [Claude Code](https://claude.com/claude-code):

- **Entwicklungsrunde** (`werkzeug/entwicklungsrunde.js`): Aus der Welt werden 100 Figuren zufällig gezogen. Jede hat eine Stimmung zum Thema, manche schweigen, die Redenden melden sich zu Wort, und das Meeting wird als Ganzes durchgespielt. Der Bericht nennt bei jeder Meinung, **von wem sie kommt** und mit einem Satz, **warum** die Figur so denkt. Er trennt die Stimmen wahrscheinlicher Nutzer von denen der übrigen Figuren und zeigt die Ergebnisse auch **nach Gruppen** (siehe unten).
- **Lebens-Simulation** (`werkzeug/lebens-simulation.js`): Freundeskreise aus der Welt leben einige Wochen. Treffen kommen zustande oder nicht. Gespielt oder genutzt wird das Produkt, etwas anderes oder gar nichts, jeweils mit Grund. Ausgewählte Abende werden im Detail durchgespielt. Am Ende steht, **wer das Produkt wirklich nutzt**, warum andere es nicht tun und was sie stattdessen machen.

Dazu kommt das Werkzeug **`werkzeug/runden-vergleich.mjs`**, das zwei Entwicklungsrunden nebeneinanderlegt, zum Beispiel Idee A gegen Idee B.

**Wichtig:** Das sind simulierte Meinungen, keine echten Menschen. Die Ergebnisse sind Hinweise und keine Daten. Wer sie für Entscheidungen nutzt, sollte die Simulation vorher an echten Testergebnissen prüfen, und zwar nach festen Regeln (siehe [Abgleich mit echten Menschen](#abgleich-mit-echten-menschen)). Echte Tests mit echten Menschen schlagen jede Simulation.

## Inhalt

| Ordner | Inhalt |
|---|---|
| `welt/` | `bauplan.md` und `bauplan.json` (Verteilungen, Orte, Listen, Quellen), `skelett.json` (Haushalte, Ehen, Kinder, Freundesnetz), `kreise.json` (Freundeskreise), `figuren-01.json` bis `figuren-10.json` (Steckbriefe F0001–F0100 und so weiter), `index.json` (kompakte Liste aller 1000 Figuren), `BEKANNTE-ABWEICHUNGEN.md` (wo die Welt vom Bauplan und von der Wirklichkeit abweicht) |
| `werkzeug/` | Workflows `entwicklungsrunde.js` und `lebens-simulation.js`, Vergleich zweier Runden `runden-vergleich.mjs`, Generator `welt-skelett.mjs`, Prüfskripte `welt-pruefen.mjs`, `welt-inhalt-pruefen.mjs` und `bauplan-pruefen.mjs`, Namensabgleich `namen-pruefen.mjs` (prüft über Wikidata, ob bekannte Personen so heißen wie Figuren; braucht Netz), Index-Skript `welt-index.mjs` |
| `vorlagen/` | `einblick-vorlage.md`: wie man den Figuren auf einer Seite mit wenig Text, drei bis sechs Bildern und einer Wortliste erklärt, worum es geht, mit ausgefülltem Beispiel |
| `rueckmeldungen/` | Rückmeldungen an die Bewohner, was aus ihren Antworten wurde, z. B. `2026-11-bewohner-umfrage.md` |
| `CHANGELOG.md` | Änderungsliste: was wann an der Welt und an den Werkzeugen geändert wurde und warum |
| `LICENSE`, `LICENSE-DATA.md` | Lizenzen: MIT für den Code, CC BY 4.0 für Daten und Texte (siehe [Lizenz](#lizenz)) |
| `laeufe/` | nur lokal: Ergebnisse eigener Läufe, wird nie mit hochgeladen (`.gitignore`) |
| `privat/` | nur lokal: private Listen, z. B. `ausschluss.json` (Namen, die die Welt nicht vergibt); wird nie mit hochgeladen (`.gitignore`). Fehlt der Ordner, überspringen Generator und Prüfskripte diesen Punkt mit einem Hinweis |

## Benutzung (Claude Code)

```
Workflow({scriptPath: '<pfad>/werkzeug/entwicklungsrunde.js', args: {
  welt: '<pfad>/welt', thema: '…', frage: '…', produkt: '…',
  material: ['<datei aus Nutzersicht>'], anzahl: 100, seed: 42,
  maxBilder: 8, wiederholen: false,          // wahlweise, siehe unten
  ausgabe: '<pfad>/laeufe/<projekt>/<datum>-<thema>',
  projektablage: '<ordner im eigenen, privaten Projekt>'   // wahlweise: Kopie des Berichts
}})
```

```
Workflow({scriptPath: '<pfad>/werkzeug/lebens-simulation.js', args: {
  welt: '<pfad>/welt', produkt: '…', version: '…', material: [ … ],
  wochen: 4, kreise: 8, abende: 3, seed: 42,
  maxBilder: 12, wiederholen: false,         // wahlweise, siehe unten
  ausgabe: '<pfad>/laeufe/<projekt>/<datum>-leben', projektablage: '…'
}})
```

Die Ausgabe gehört nach `laeufe/`, das nicht mit hochgeladen wird. Was ihr behalten wollt, legt ihr über `projektablage` in eurem eigenen Projekt ab.

**Material:** Am besten beginnt das Material mit einem kurzen Einblick nach [vorlagen/einblick-vorlage.md](vorlagen/einblick-vorlage.md): eine Seite, wenig Text, drei bis sechs Bilder, eine Wortliste. Habt ihr die Bewohner schon einmal befragt, könnt ihr in der nächsten Runde eine Rückmeldung wie [rueckmeldungen/2026-11-bewohner-umfrage.md](rueckmeldungen/2026-11-bewohner-umfrage.md) als Material mitgeben. Die Figuren wissen dann, was aus ihren früheren Antworten geworden ist.

### Optionen

Alle Optionen stehen im Kopf des jeweiligen Workflows. Die wichtigsten:

- **`maxBilder`** (Standard 8 in der Entwicklungsrunde, 12 in der Lebens-Simulation, kleinster Wert 1): So viele Bilder des Materials sieht jeder Agent höchstens. Bei mehr Bildern wird gleichmäßig über die Liste verteilt ausgewählt; das erste und das letzte Bild sind immer dabei, die Reihenfolge in `material` zählt. Jedes Bild wird höchstens einmal geöffnet. Andere Dateien sind nicht begrenzt.
- **`wiederholen`** (Standard aus): Dieselbe Runde läuft ein zweites Mal mit denselben Figuren, in der Lebens-Simulation mit denselben Kreisen. Der Bericht zeigt, wo beide Durchgänge übereinstimmen und wo nicht. So seht ihr, wie sicher ein Ergebnis ist. Durchgang 2 liegt unter `<ausgabe>/durchgang-2/`. Der Lauf kostet etwa das Doppelte.
- **`bilderBeschreiben`** (nur Lebens-Simulation): Vor den Abenden beschreibt ein Agent jedes Bild des Materials genau einmal (`bilder-beschreibung.md` im Ausgabe-Ordner). Die Spielleiter lesen diese Beschreibung und öffnen danach nur noch Bilder aus der `maxBilder`-Auswahl, und zwar nur bei Bedarf und jedes höchstens einmal. Das lohnt sich bei vielen Bildern, am besten zusammen mit `wochenOhneDateien: true`.
- **`sparModell`** und **`sparEffort`** (nur Entwicklungsrunde): gelten nur für die Stimmung aller Gezogenen (Standard `'sonnet'` und `'medium'`, günstiger z. B. `'haiku'` und `'low'`). Wortmeldungen, Diskussion und Bericht bleiben, wie sie sind.
- **`diskussionModell`**, **`diskussionEffort`**, **`berichtModell`**, **`berichtEffort`** (nur Entwicklungsrunde): Modell und Denkaufwand für die Diskussion und den Bericht, z. B. `'sonnet'` und `'medium'`. Ohne Angabe laufen beide mit dem Modell der Sitzung, wie bisher.
- **`spielleiterModell`**, **`spielleiterEffort`**, **`auswertungModell`**, **`auswertungEffort`**, **`beschreibenModell`**, **`beschreibenEffort`** (nur Lebens-Simulation): Modell und Denkaufwand für die Spielleiter der Abende, die Auswertung und die Bildbeschreibung (`bilderBeschreiben`). Ohne Angabe laufen sie mit dem Modell der Sitzung, wie bisher. Ein schwächeres Modell spart Tokens, kann Szenen und Bericht aber flacher machen.

`maxBilder` und `bilderBeschreiben` ändern, wie die Figuren das Material wahrnehmen. Läufe, die ihr miteinander vergleicht oder an echten Tests prüft, fahrt ihr mit denselben Einstellungen.

### Immer dabei

- **Begründung:** Zu jeder Meinung gibt die Figur einen kurzen Satz, warum sie so denkt (Feld `begruendung`). Das gilt für die Stimmung und die Wortmeldung, in der Lebens-Simulation für die Meinung nach dem Abend. Der Bericht nennt den Satz bei der Meinung.
- **Nach Gruppen:** Der Bericht hat einen eigenen Teil mit Schülern, Auszubildenden und Studierenden, Berufstätigen, Eltern, Eltern mit Kindern unter 12, Rentnern, Arbeitssuchenden und Sonstigen. Die Zahlen zählt das Skript aus den Feldern des Steckbriefs (`status`, `kinder_ids`, `kleine_kinder`, `kinder_ausserhalb`); sie stehen in `zahlen.nach_gruppen`. Jede Figur hat genau eine Lebenslage, die Eltern werden quer dazu gezählt. Kleine Gruppen sind wenig aussagekräftig.

### Zwei Runden vergleichen

```
node werkzeug/runden-vergleich.mjs --a <rohdaten.json> --b <rohdaten.json> --ausgabe <ordner> [--namen "Idee A" "Idee B"]
```

Das Werkzeug legt zwei Entwicklungsrunden nebeneinander und schreibt `vergleich.md` und eine eigenständige `vergleich.html` in den Ausgabeordner. Es zeigt Interesse und Nutzungsabsicht insgesamt und nach Alter, was den Rednern am häufigsten gefällt und stört, und bei Figuren, die in beiden Runden saßen, wer seine Meinung geändert hat (mit Begründung, sobald die Rohdaten ein solches Feld haben). Es sagt selbst, wenn Gruppen zu klein sind (unter 5 Figuren) und wenn die Ziehungen verschieden sind. Es braucht nur Node und kein Netz. Für einen fairen Vergleich fahrt ihr beide Runden mit demselben `seed` und denselben Einstellungen.

## Abgleich mit echten Menschen

Bevor ihr Ergebnissen der Welt traut, vergleicht ihr einen Lauf mit einem echten Test (Testabend, Umfrage). Damit der Vergleich nicht im Nachhinein schöngerechnet wird, gilt diese Treffer-Regel. Sie steht **vor dem Lauf schriftlich fest** und wird danach nicht geändert.

**Vorher festlegen**

- Die Liste der echten Befunde. Für jeden Befund steht fest: **Kern** (was genau gesagt wurde), **Teil** (dieselbe Richtung, aber ungenau oder pauschal) und **Gegenteil**.
- Für jeden Befund: Kann die Welt ihn mit dem Material überhaupt sehen? Sonst zählt er nicht.
- Beide Seiten bekommen dieselben Fragen.

**Wertung je Befund**

- **Getroffen:** Mitspielende Figuren sagen den Kern bei mindestens der Hälfte der Gelegenheiten, mindestens zweimal, und das Gegenteil kommt seltener vor.
- **Teilweise getroffen:** Kern oder Teil kommen vor, aber zu selten. Oder Kern und Gegenteil sind etwa gleich häufig.
- **Verfehlt:** alles andere; „durch Gegenteil“, wenn das Gegenteil häufiger ist als Kern und Teil zusammen.
- Pauschale Aussagen wie „alles zu leicht“ zählen höchstens als Teil. Jede Wertung braucht ein wörtliches Zitat.

**Wer wertet:** Zwei Prüfer, die am Lauf nicht beteiligt waren, werten unabhängig voneinander. Bei Uneinigkeit gilt die schwächere Stufe.

**Ab wann die Welt brauchbar ist:** Getroffen zählt 1, teilweise 0,5, verfehlt 0, gewichtet nach Stärke des echten Befunds, je Bereich (etwa Verstehen oder Spaß).

- **Als Hinweis** taugt die Welt für einen Bereich ab 0,5, wenn mindestens ein starker Befund getroffen ist und keiner durch Gegenteil verfehlt.
- **Als Vorfilter** taugt sie ab 0,6, wenn alle starken Befunde mindestens teilweise getroffen sind, und das bei zwei Abgleichen nacheinander.
- Darunter wird die Welt für diese Frage nicht genutzt.

Vergleiche ohne personenbezogene Daten echter Menschen sind als Beitrag willkommen (siehe [CONTRIBUTING.md](CONTRIBUTING.md)).

## Mitmachen

Neue Figuren, Korrekturen, neue Orte, bessere Werkzeuge: Wie das geht, steht in [CONTRIBUTING.md](CONTRIBUTING.md). Beiträge mit echten Personen oder verletzenden Klischees nehmen wir nicht an.

## Hinweise

- **Alles erfunden:** Alle Figuren und Familien der Welt sind erfunden, ebenso ihre Schulen und Betriebe. Ausgenommen sind Hochschulen und öffentliche Einrichtungen (nächster Punkt). Ähnlichkeiten mit lebenden oder verstorbenen Personen und Übereinstimmungen mit echten Schulen oder Firmen sind zufällig und nicht beabsichtigt.
- **Echte Orte und Einrichtungen:** Orte, Stadtteile, Straßen und Hochschulen sind echt, ebenso öffentliche Einrichtungen wie die Bundeswehr und andere Streitkräfte, Krankenhäuser, Gerichte, Polizei, Behörden und Flughäfen. Alles, was in den Steckbriefen über sie gesagt wird, ist erfunden. Die Ortsbeschreibungen im Bauplan sind grobe Zusammenfassungen und Schätzungen.
- **Wie die Welt entstanden ist:** Die Verteilungen beruhen auf öffentlichen Statistiken (siehe [Quellen](welt/bauplan.md#quellen-lizenzen-und-namensnennung)). Die Steckbriefe wurden mit KI-Sprachmodellen geschrieben und mit Prüfskripten geprüft. Sie beruhen nicht auf Befragungen oder Daten echter Menschen.
- **Marken:** Genannte Spiele, Apps, Geräte und Marken gehören ihren Inhabern. MSY-Welt steht in keiner Verbindung zu ihnen.
- **Figuren unter 18:** Die Welt enthält 132 Figuren zwischen 12 und 17 Jahren. Wer Produkte prüft, die Minderjährigen nicht angeboten werden dürfen (zum Beispiel Glücksspiel, Alkohol oder Inhalte ab 18), lässt ihre Stimmen aus der Auswertung heraus.
- **Keine echten Daten:** Gebt den Workflows kein Material mit, das personenbezogene Daten echter Menschen enthält.
- **Etwas wiedererkannt?** Wer meint, sich selbst, eine andere Person oder eine Einrichtung in der Welt wiederzuerkennen, meldet sich über ein Issue oder über die Kontaktdaten im [Impressum](https://web.msystudio.com/impressum). Wir prüfen die Stelle und ändern sie.

## Lizenz

- **Code** in `werkzeug/`: [MIT-Lizenz](LICENSE).
- **Daten und Texte** (alles in `welt/`, `vorlagen/` und `rueckmeldungen/` sowie diese Dokumentation): [Creative Commons Namensnennung 4.0 International (CC BY 4.0)](LICENSE-DATA.md).

Ihr dürft alles nutzen, verändern und weitergeben, auch kommerziell. Bedingung ist die Namensnennung, zum Beispiel: *„MSY-Welt“ von MSY Studio, CC BY 4.0*, mit Link zu diesem Projekt. Änderungen macht ihr kenntlich. An den Ergebnissen eurer eigenen Läufe beansprucht MSY Studio keine Rechte.

**Ausgenommen:**
- **Werte aus Quellen:** Für Zahlen, die aus Statistiken übernommen sind, gelten zusätzlich die Bedingungen der Herausgeber, vor allem für die UN-Daten (CC BY 3.0 IGO) und die Statcounter-Werte (CC BY-SA 3.0) im Bauplan. Einzelheiten und die nötige Namensnennung stehen in [welt/bauplan.md](welt/bauplan.md#quellen-lizenzen-und-namensnennung).
- **Name und Logo:** Der Name „MSY Studio“ und das Logo von MSY Studio fallen nicht unter die Lizenzen. Sie dürfen nicht so verwendet werden, dass der Eindruck entsteht, MSY Studio stehe hinter einem anderen Projekt oder unterstütze es. Die Namensnennung nach der Lizenz bleibt davon unberührt.

## Stand

**Veröffentlicht:** Version 1.0 der Welt, Stichtag 07.11.2026. Neuere, noch nicht veröffentlichte Änderungen an den Werkzeugen und Unterlagen stehen in [CHANGELOG.md](CHANGELOG.md). Wo die Welt vom Bauplan und von der Wirklichkeit abweicht, steht in [welt/BEKANNTE-ABWEICHUNGEN.md](welt/BEKANNTE-ABWEICHUNGEN.md).

Herausgeber: MSY Studio · [Impressum](https://web.msystudio.com/impressum) (gilt auch für den GitHub-Auftritt von MSY Studio)

---

## English summary

**Before you build, MSY-Welt shows you how very different people might react to your idea.**

MSY-Welt is a **fictional world of 1,000 people** with jobs or schools, families (some married to each other, some with children), friendships, problems, free time, phones and gaming habits. They live mainly in Germany and Türkiye and in many other countries. 70 % decide by gut feeling, 30 % think analytically like an AI. There are **no target groups**: interests emerge from each figure's life. The data is in German. What changed when and why: [CHANGELOG.md](CHANGELOG.md).

It comes with two [Claude Code](https://claude.com/claude-code) workflows:
- **Entwicklungsrunde** (development round): 100 random figures react to a question. Some stay silent, some speak up, and every opinion is reported together with who said it and a one-sentence reason why (field `begruendung`). The report also has a section by life situation (pupils, trainees and students, employed, parents, parents of children under 12, retirees, job seekers, others), counted by the script from the profile fields and stored in `zahlen.nach_gruppen`.
- **Lebens-Simulation** (life simulation): friend circles live for a few weeks, meet or don't, and use the product, something else or nothing, each time with a reason.

**Options** (all documented at the top of each workflow):
- `maxBilder` (default 8 in the development round, 12 in the life simulation, minimum 1): the most images of the material any agent sees. With more images, a selection spread evenly over the list is used (first and last always included, order in `material` counts); each image is opened at most once. Other files are not limited.
- `wiederholen` (default off): the same round runs a second time with the same figures (same circles in the life simulation), and the report shows where both passes agree and where they don't. Pass 2 is in `<ausgabe>/durchgang-2/`; the run costs about twice as much.
- `bilderBeschreiben` (life simulation): one agent describes every image once before the evenings (`bilder-beschreibung.md`); afterwards the game masters open only images from the `maxBilder` selection, only when needed and each at most once. Best combined with `wochenOhneDateien: true`.
- `sparModell` and `sparEffort` (development round): model and effort for the first reactions of all drawn figures only (default `'sonnet'` and `'medium'`, cheaper e.g. `'haiku'` and `'low'`).
- `diskussionModell`, `diskussionEffort`, `berichtModell`, `berichtEffort` (development round): model and effort for the discussion and the report, e.g. `'sonnet'` and `'medium'`; without them both use the session's model, as before.
- `spielleiterModell`, `spielleiterEffort`, `auswertungModell`, `auswertungEffort`, `beschreibenModell`, `beschreibenEffort` (life simulation): model and effort for the game masters of the evenings, the evaluation and the image description (`bilderBeschreiben`); without them they use the session's model, as before. A weaker model saves tokens but may make scenes and report flatter.

`maxBilder` and `bilderBeschreiben` change what the figures perceive: use the same settings for runs you compare or check against real tests.

**Comparing two rounds:** `node werkzeug/runden-vergleich.mjs --a <rohdaten.json> --b <rohdaten.json> --ausgabe <folder> [--namen "Idea A" "Idea B"]` writes `vergleich.md` and a standalone `vergleich.html`: interest and intent to use overall and by age, what speakers like and dislike most, and which figures sat in both rounds and changed their opinion. It warns about groups under 5 figures and about different draws. Node only, no internet needed.

**Material:** start with a one-page briefing following [vorlagen/einblick-vorlage.md](vorlagen/einblick-vorlage.md) (little text, three to six images, a glossary). Feedback to the residents such as [rueckmeldungen/2026-11-bewohner-umfrage.md](rueckmeldungen/2026-11-bewohner-umfrage.md) can be passed as material in the next round, so the figures know what became of their earlier answers.

**Comparison with real people.** Results are **simulated opinions, not real people**. Before relying on them, compare a run with a real test under a hit rule fixed in writing before the run: list the real findings, each with its core, a partial version and its opposite, and only those the world can see in the material. A finding is *hit* when participating figures state the core in at least half of the occasions (at least twice) and the opposite is rarer; *partly hit* when core or partial version appear too rarely or core and opposite are about equally frequent; *missed* otherwise. Every rating needs a verbatim quote. Two reviewers not involved in the run rate independently; if they disagree, the weaker rating counts. Hit counts 1, partly 0.5, missed 0, weighted by the strength of the real finding, per area. The world serves as a *hint* for an area from 0.5 with at least one strong finding hit and none missed by its opposite, and as a *pre-filter* only from 0.6 with all strong findings at least partly hit, in two comparisons in a row. Below that it is not used for the question.

Contributions are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md).

**Notes.** All figures and families are fictional, and so are their schools and businesses, except universities and public institutions; any resemblance to real persons, living or dead, or to real schools or companies is coincidental. Places, neighbourhoods, streets and universities are real, and so are public institutions such as the German Bundeswehr and other armed forces, hospitals, courts, the police, public authorities and airports, but everything the profiles say about them is fictional; the place descriptions in the blueprint are rough summaries and estimates. The distributions are based on public statistics; the profiles were written with AI language models and checked with scripts, not taken from surveys or data of real people. Games, apps, devices and brands mentioned belong to their owners; MSY-Welt is not affiliated with them. The world contains 132 figures aged 12 to 17: leave their votes out when testing products that may not be offered to minors (e.g. gambling, alcohol, adult content). Do not give the workflows material containing personal data of real people. If you think you recognise yourself, another person or an institution, open an issue or use the contact details in the [legal notice](https://web.msystudio.com/impressum).

**License.** Code in `werkzeug/`: [MIT](LICENSE). Data and texts (everything in `welt/`, `vorlagen/`, `rueckmeldungen/` and this documentation): [CC BY 4.0](LICENSE-DATA.md). Attribution, for example: *"MSY-Welt" by MSY Studio, CC BY 4.0*, with a link to this project; please indicate changes. MSY Studio claims no rights in the results of your own runs. Excluded: values taken from statistics keep their publishers' conditions, notably UN data (CC BY 3.0 IGO) and Statcounter values (CC BY-SA 3.0), see [welt/bauplan.md](welt/bauplan.md#quellen-lizenzen-und-namensnennung); the name "MSY Studio" and its logo are not licensed and must not be used to suggest that MSY Studio is behind or endorses another project.

**Status.** Published: version 1.0 of the world, reference date 7 November 2026; newer, unreleased changes to tools and documents are listed in [CHANGELOG.md](CHANGELOG.md). Known deviations from the blueprint and from reality: [welt/BEKANNTE-ABWEICHUNGEN.md](welt/BEKANNTE-ABWEICHUNGEN.md) (in German). Publisher: MSY Studio, [legal notice (Impressum)](https://web.msystudio.com/impressum), which also covers MSY Studio's presence on GitHub.
