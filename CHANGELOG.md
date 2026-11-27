# Änderungsliste

*English summary below.*

Hier steht, was an der MSY-Welt wann geändert wurde und warum. Das neueste steht oben. Wer etwas ändert, trägt es hier ein: Datum, was, warum, welche Dateien. Die Welt selbst (`welt/`) ist seit der ersten Veröffentlichung unverändert; Änderungen an den Figuren, am Bauplan oder an den Quoten kommen hier mit Grund hinein, damit nachvollziehbar bleibt, warum sich Ergebnisse alter und neuer Läufe unterscheiden können.

## Noch nicht veröffentlicht

Die Einträge vom 26.11.2026 stammen, wo nicht anders vermerkt, **aus der Bewohner-Umfrage** vom November 2026: Die Figuren der Welt wurden gefragt, was sie vom Projekt halten und was besser werden soll. Was daraus wurde, steht für die Bewohner in [`rueckmeldungen/2026-11-bewohner-umfrage.md`](rueckmeldungen/2026-11-bewohner-umfrage.md). Die Welt selbst (`welt/`) ist dabei unverändert geblieben.

### 26.11.2026: Modell und Denkaufwand weiterer Agenten wählbar

- **Was:** Neue Optionen in der Entwicklungsrunde: `diskussionModell`, `diskussionEffort`, `berichtModell`, `berichtEffort`. In der Lebens-Simulation: `spielleiterModell`, `spielleiterEffort`, `auswertungModell`, `auswertungEffort`, `beschreibenModell`, `beschreibenEffort`. Damit lassen sich Modell und Denkaufwand der Agenten wählen, die bisher immer mit dem Modell der Sitzung liefen. Ohne die Optionen bleibt alles wie bisher. Dazu eine kleine Korrektur: `maxBilder: 0` ergibt jetzt 1 statt den Standard.
- **Warum:** nicht aus der Umfrage, sondern zum Sparen: Läuft die Sitzung mit dem stärksten Modell, sind Diskussion, Bericht, Spielleiter und Auswertung die teuersten Teile eines Laufs. `maxBilder: 0` lieferte bisher stillschweigend den Standard (8 bzw. 12), obwohl der kleinste Wert 1 ist.
- **Vergleichbarkeit:** Ein anderes Modell oder ein anderer Denkaufwand kann Meeting, Szenen und Bericht verändern. Läufe, die verglichen werden, mit denselben Einstellungen fahren.
- **Dateien:** `werkzeug/entwicklungsrunde.js`, `werkzeug/lebens-simulation.js`, `README.md`, `README.tr.md`.

### 26.11.2026: Weniger Bilder je Figur

- **Was:** Neue Option `maxBilder` in beiden Workflows (Standard 8 in der Entwicklungsrunde, 12 in der Lebens-Simulation, kleinster Wert 1). Jeder Agent sieht höchstens so viele Bilder des Materials, gleichmäßig über die Liste verteilt, erstes und letztes immer, jedes höchstens einmal. Andere Dateien sind nicht begrenzt. Mit `bilderBeschreiben` öffnen die Spielleiter nur noch Bilder aus dieser Auswahl, nur bei Bedarf.
- **Warum:** aus der Bewohner-Umfrage: weniger Bilder, aber nicht ganz ohne. Viele Bilder kosten viel Rechenzeit.
- **Vergleichbarkeit:** Läufe mit mehr Bildern als dem Standard sehen jetzt weniger Bilder als vorher. Auch mit wenigen Bildern ist die Anweisung neu: jedes Bild nur einmal, gleich zu Beginn ansehen. Wer alte und neue Läufe vergleicht, fährt am besten beide neu.
- **Dateien:** `werkzeug/entwicklungsrunde.js`, `werkzeug/lebens-simulation.js`.

### 26.11.2026: Begründung zu jeder Meinung

- **Was:** Zu jeder Meinung gibt die Figur einen kurzen Satz, warum sie so denkt (Feld `begruendung`): bei Stimmung und Wortmeldung, in der Lebens-Simulation bei der Meinung nach dem Abend. Der Bericht nennt den Satz bei der Meinung.
- **Warum:** aus der Bewohner-Umfrage: Wer eine Meinung liest, soll sehen, woher sie kommt und warum.
- **Vergleichbarkeit:** Die Aufträge an die Figuren sind dadurch etwas länger. Ergebnisse neuer Läufe können leicht von alten abweichen.
- **Dateien:** `werkzeug/entwicklungsrunde.js`, `werkzeug/lebens-simulation.js`.

### 26.11.2026: Ergebnis nach Gruppen

- **Was:** Der Bericht hat einen eigenen Teil nach Lebenslage: Schüler, Auszubildende und Studierende, Berufstätige, Eltern, Eltern mit Kindern unter 12, Rentner, Arbeitssuchende, Sonstige. Das Skript zählt aus den Feldern des Steckbriefs (`status`, `kinder_ids`, `kleine_kinder`, `kinder_ausserhalb`), die Zahlen stehen in `zahlen.nach_gruppen`. Jede Figur hat genau eine Lebenslage, Eltern werden quer dazu gezählt.
- **Warum:** aus der Bewohner-Umfrage: sehen, was Schüler, Eltern, Rentner und andere jeweils sagen.
- **Dateien:** `werkzeug/entwicklungsrunde.js`, `werkzeug/lebens-simulation.js`.

### 26.11.2026: Dieselbe Runde zweimal

- **Was:** Neue Option `wiederholen` (Standard aus) in beiden Workflows. Dieselbe Runde läuft ein zweites Mal mit denselben Figuren, in der Lebens-Simulation mit denselben Kreisen. Der Bericht zeigt, wo beide Durchgänge übereinstimmen und wo nicht. Durchgang 2 liegt unter `<ausgabe>/durchgang-2/`.
- **Warum:** aus der Bewohner-Umfrage: zeigen, ob bei einer Wiederholung dasselbe herauskommt, also wie sicher ein Ergebnis ist. Der Lauf kostet etwa das Doppelte.
- **Dateien:** `werkzeug/entwicklungsrunde.js`, `werkzeug/lebens-simulation.js`.

### 26.11.2026: Zwei Runden nebeneinander vergleichen

- **Was:** Neues Werkzeug `werkzeug/runden-vergleich.mjs`. Es liest die `rohdaten.json` von zwei Entwicklungsrunden und schreibt eine Vergleichstabelle als Markdown und als eigenständige HTML-Datei: Interesse und Nutzungsabsicht insgesamt und nach Alter, was den Rednern am häufigsten gefällt und stört, und bei Figuren, die in beiden Runden saßen, wer seine Meinung geändert hat (mit Begründung, sobald die Rohdaten sie enthalten).
- **Warum:** aus der Bewohner-Umfrage. Wer zwei Ideen gegeneinander prüfen will (Idee A gegen Idee B), musste bisher zwei Berichte von Hand nebeneinanderlegen. Der Vergleich macht sichtbar, wo sich die Runden unterscheiden, und warnt, wenn Gruppen zu klein sind (unter 5 Figuren) oder die Ziehungen verschieden.
- **Dateien:** `werkzeug/runden-vergleich.mjs` (neu).

### 26.11.2026: Treffer-Regel für den Abgleich mit echten Menschen

- **Was:** Neuer Abschnitt „Abgleich mit echten Menschen“ in der `README.md`. Vor jedem Abgleich steht schriftlich fest, welche echten Befunde zählen, was je Befund als Kern, Teil und Gegenteil gilt und ob die Welt ihn mit dem Material sehen kann. Zwei unbeteiligte Prüfer werten unabhängig, bei Uneinigkeit gilt die schwächere Stufe. Dazu Schwellen, ab wann die Welt als Hinweis oder als Vorfilter taugt.
- **Warum:** aus der Bewohner-Umfrage: Es ist nicht belegt, dass die Welt so reagiert wie echte Menschen. Eine vorher festgelegte Regel verhindert, dass ein Vergleich nachträglich schöngerechnet wird.
- **Dateien:** `README.md`, `CONTRIBUTING.md`, `CLAUDE.md`.

### 26.11.2026: Kürzer erklären, Rückmeldung an die Bewohner, ein Satz zum Nutzen

- **Was:** Neue Vorlage `vorlagen/einblick-vorlage.md`: ein Einblick auf einer Seite mit wenig Text, drei bis sechs Bildern und Wortliste, mit ausgefülltem Beispiel zu einem erfundenen Thema. Neue Rückmeldung `rueckmeldungen/2026-11-bewohner-umfrage.md`: was aus den Antworten der Umfrage wurde, in einfacher Sprache; sie kann in der nächsten Runde als Material mit. Ein Satz zum Nutzen steht oben in `README.md` und `CONTRIBUTING.md`, in der README auf Deutsch, Englisch und Türkisch. README, CONTRIBUTING und CLAUDE.md beschreiben die neuen Optionen und Werkzeuge; der englische Teil ist nachgezogen.
- **Warum:** aus der Bewohner-Umfrage: zu viel Text und Fachwörter, Wunsch nach Bildern; wer fragt, soll zeigen, was aus den Antworten wurde; das Projekt soll in einem Satz sagen, wozu es gut ist; Texte auch auf Türkisch.
- **Dateien:** `vorlagen/einblick-vorlage.md` (neu), `rueckmeldungen/2026-11-bewohner-umfrage.md` (neu), `README.md`, `CONTRIBUTING.md`, `CLAUDE.md`.

### 26.11.2026: Diese Änderungsliste

- **Was:** Neue Datei `CHANGELOG.md`.
- **Warum:** aus der Bewohner-Umfrage: nachvollziehbar machen, was wann an der Welt geändert wurde und warum.
- **Dateien:** `CHANGELOG.md` (neu).

## 11.11.2026

### Werkzeuge sparsamer, Rednerauswahl gerechter

- **Was:** In der Entwicklungsrunde entscheidet bei Gleichstand der Redewilligen eine aus dem Startwert gemischte Reihenfolge statt der Kennung. Neue Optionen `sparModell` und `sparEffort` für die Stimmung aller Gezogenen. In der Lebens-Simulation neue Option `bilderBeschreiben`: ein Agent beschreibt jedes Bild des Materials einmal, die Spielleiter lesen den Text.
- **Warum:** Erstens kosten Läufe mit vielen Figuren und vielen Bildern viel Rechenzeit. Zweitens sind die Kennungen nach Ländern vergeben; bei Gleichstand kamen deshalb fast nur Figuren eines Landes zu Wort. Alte Aufrufe ohne die neuen Optionen erzeugen dieselben Agenten-Aufrufe wie vorher; nur bei mehr Redewilligen als `maxRedner` fällt ein Gleichstand jetzt anders aus. `bilderBeschreiben` ändert, wie die Spielleiter das Material wahrnehmen: Läufe, die verglichen werden, mit derselben Einstellung fahren.
- **Dateien:** `werkzeug/entwicklungsrunde.js`, `werkzeug/lebens-simulation.js`, `README.md`, `CLAUDE.md`.

### Erste Veröffentlichung

- **Was:** 1000 erfundene Figuren ab 12 Jahren in 20 Nachbarschaften und 12 Ländern (`welt/figuren-01.json` bis `figuren-10.json`), mit Haushalten, Betrieben und Freundesnetz (`welt/skelett.json`), Freundeskreisen (`welt/kreise.json`), Index (`welt/index.json`) und Bauplan mit Quoten und Quellen (`welt/bauplan.json`, `welt/bauplan.md`). Dazu `welt/BEKANNTE-ABWEICHUNGEN.md`, zwei Workflows (`werkzeug/entwicklungsrunde.js`, `werkzeug/lebens-simulation.js`), der Generator `werkzeug/welt-skelett.mjs`, Prüfskripte (`werkzeug/welt-pruefen.mjs`, `werkzeug/welt-inhalt-pruefen.mjs`, `werkzeug/bauplan-pruefen.mjs`, `werkzeug/welt-index.mjs`), der Namensabgleich `werkzeug/namen-pruefen.mjs`, die Lizenzen und die Regeln zum Mitmachen.
- **Warum:** Bevor man etwas baut, das Menschen erleben, will man wissen, wie unterschiedliche Leute darauf reagieren. Die Welt macht das ohne Zielgruppen möglich und ist offen, damit andere sie nutzen und mitentwickeln können. Die Verteilungen folgen öffentlichen Statistiken (Stand der Zahlen: 07.11.2026); wo sie bewusst oder unbeabsichtigt abweichen, steht es in `welt/BEKANNTE-ABWEICHUNGEN.md`.
- **Dateien:** alle.

---

## English summary

This file lists what changed in MSY-Welt, when and why, newest first. Whoever changes something adds an entry: date, what, why, files. The world itself (`welt/`) is unchanged since the first release; changes to figures, the blueprint or its quotas go in here with a reason, so differences between old and new runs can be traced.

- **Unreleased, 2026-11-26, all from the residents' survey of November 2026** (feedback to the residents: `rueckmeldungen/2026-11-bewohner-umfrage.md`; the world itself is unchanged):
  - new option `maxBilder` in both workflows (default 8 / 12): each agent sees at most that many images, spread evenly, first and last always, each opened only once; runs with more images now see fewer than before, and the new instruction applies to all runs, so old and new runs are best compared by rerunning both;
  - a one-sentence reason (`begruendung`) with every opinion, shown in the report; prompts are slightly longer, so new runs may differ slightly from old ones;
  - results by life situation in the report (`zahlen.nach_gruppen`), counted by the script from the profile fields;
  - new option `wiederholen`: the same round runs twice with the same figures or circles, the report shows where both passes agree (about twice the cost);
  - new tool `werkzeug/runden-vergleich.mjs` compares two development rounds side by side (interest and intent to use overall and by age, what speakers like and dislike most, and which figures sat in both rounds and changed their opinion), as Markdown and as a standalone HTML file;
  - hit rule for comparisons with real people, fixed in writing before the run (README section "Abgleich mit echten Menschen");
  - one-page briefing template `vorlagen/einblick-vorlage.md`, feedback page `rueckmeldungen/2026-11-bewohner-umfrage.md`, a purpose sentence in German, English and Turkish at the top of the README, documentation updated;
  - this changelog.
- **Unreleased, 2026-11-26, not from the survey:** new options to choose model and effort for agents that used the session's model: `diskussionModell`, `diskussionEffort`, `berichtModell`, `berichtEffort` (development round) and `spielleiterModell`, `spielleiterEffort`, `auswertungModell`, `auswertungEffort`, `beschreibenModell`, `beschreibenEffort` (life simulation); without them nothing changes. Fix: `maxBilder: 0` now gives 1 instead of the default.
- **2026-11-11:** workflows made cheaper (`sparModell`, `sparEffort`, `bilderBeschreiben`); tie-break for speakers now uses a shuffled order from the seed instead of the ID, because IDs are assigned by country.
- **2026-11-11:** first release: 1000 invented figures, blueprint with sources, two workflows, generator, check scripts, licences.
