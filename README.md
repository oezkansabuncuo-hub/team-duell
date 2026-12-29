# Team-Duell im Club A

Eine Woche, zwei Teams, sieben Bereiche. Wo ein Team führt, geht das Licht in seiner Farbe an.

**Ausprobieren:** https://oezkansabuncuo-hub.github.io/team-duell/

| Ansicht | Link | Für wen |
| --- | --- | --- |
| Handy | [Startseite](https://oezkansabuncuo-hub.github.io/team-duell/) | Mitglieder und Gäste |
| Club-Bildschirm | [`#club`](https://oezkansabuncuo-hub.github.io/team-duell/#club) | Fernseher in West |
| Club-Bildschirm, Tablet | [`#nord`](https://oezkansabuncuo-hub.github.io/team-duell/#nord) | Tablet in Nord, quer |
| Personal | [`#personal`](https://oezkansabuncuo-hub.github.io/team-duell/#personal) | Trainerteam |

## So läuft ein Tag

1. Tagescode vom Club-Bildschirm scannen: +1, danach zählen die Missionen. Der Code wechselt alle zehn Minuten, in der Demo bleibt er den ganzen Tag gleich. Fällt ein Bildschirm aus, zählen die Schilder nach etwa zehn Minuten auch ohne ihn.
2. Trainieren und das Schild im Bereich scannen: +2 je Mission.
3. Alle drei Missionen oder ein Kurs: +3.

Ohne Empfang merkt sich die App die Scans und reicht sie am selben Tag nach.

- **Kein Smartphone:** Der Empfang meldet an und trägt mit dem Codewort vom Schild die Punkte ein (Personal, Mitglieder).
- **Erinnern:** Auf Wunsch per Kalenderdatei. Dazu gibt es jeden Tag eine fertige Story (Personal, Drucken & Storys).
- **Ein Konto je Handy.** „Alle Spieler löschen“ gibt die Handys für die nächste Runde wieder frei.
- **Auswertung:** Training, Empfehlungen, West und Nord, Spielprüfung und Finanzen (Personal, Auswertung). Der Club kommt vom Schild, darum für West und Nord getrennt drucken. In der Demo sind Clubs und Rollen erfunden.
- **Preise:** Ab drei Trainingstagen bekommt jeder im Siegerteam einen Preis, dazu eine Verlosung. Wie viele ihr braucht, steht unter Personal, Preise.

## Demo und echter Betrieb

Fast alles steckt in `index.html`. Ganz oben steht eine Zeile für die Datenbank:

```js
const DATENBANK = { url: "", key: "" };
```

- **Leer:** Demo mit erfundenen Beispieldaten. Alles bleibt im eigenen Browser. Testpasswort: `demo`. Bitte keine echten Mitgliederdaten eintragen.
- **Ausgefüllt:** Alle Geräte sehen denselben Stand. Anleitung und Schutzregeln stehen im Personal-Bereich unter Einstellungen, Datenbank. Der kostenlose Tarif von Firebase reicht. Trainerteam und Leitung bekommen eigene Zugänge, die Finanzen sieht nur die Leitung.

Mit `?demo` hinter der Adresse lässt sich die Demo auch dann noch zeigen.

`sw.js` hält die App bereit, wenn gar kein Netz da ist. Ohne diese Datei läuft alles andere trotzdem.

## Vor dem Start: Impressum und Logo

Impressum, Datenschutz, Teilnahmebedingungen und Kontakt stehen im Menü und haben eigene Links, zum Beispiel `#impressum`. Die Angaben vom Anbieter und das Logo trägt das Team unter Personal, Einstellungen ein. Mit „Fertige index.html speichern“ kommen sie fest in die Datei.

Im echten Betrieb bleibt die Anmeldung zu, bis Anbieter und Preise eingetragen sind. Die Texte sind Vorlagen und müssen vor dem Start geprüft werden.

## Verwendete Bausteine

- Schrift [Jost](https://github.com/indestructible-type/Jost) und Klappziffern [Sofia Sans Extra Condensed](https://github.com/lettersoup/Sofia-Sans), beide SIL Open Font License 1.1
- QR-Leser [jsQR](https://github.com/cozmo/jsQR), Apache License 2.0
