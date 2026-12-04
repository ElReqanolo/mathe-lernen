# Lern-Quest

Spielerische Lernseite für mehrere Fächer: `index.html` im Browser öffnen (läuft offline, KaTeX liegt in `katex/`). Startseite = Fachauswahl; XP, Level und Serie zählen fächerübergreifend.

**Mathe:** LGS & Interpolation · Vektoren & Geraden · Skalarprodukt & Winkel · Ebenen & Vektorprodukt · Abstände · Komplexe Zahlen · Polarform, Wurzeln & Logarithmus · Polynomdivision & Restsatz – dazu die passenden Aufgaben der Probeklausur HM1 (2014).

**BWL** (`bwl.js`, nur prüfungsrelevante Teile aus ABWL I und Management): Grundlagen & Ziele · Rentabilität & Leverage · Rechtsformen · Zusammenarbeit von Unternehmen · Organisation · Rechnungswesen · Finanzierung & Investition · Management, Ziele & Unternehmenskultur · Strategische Analyse · Strategien & BCG-Matrix.

**Baukonstruktion** (`bau.js`, Skript Entwurfs- und Baukonstruktionstechnik): Architekt, HOAI & Planungsrecht · Gebäudeklassen & Sonderbauten · Gründung & Mauerwerk · Stahlbeton, Schalung & Decken · Wandaufbau, Dämmstoffe & Türen · Wärmeschutz & U-Wert · Feuchte, Wärmebrücken & Schimmel · Schall & Akustik · Treppen & Rampen · Dächer · Pläne verstehen · Gebäudehülle, A/V & Geschosshöhen. ❗ markiert Inhalte der Folien mit dem Ausrufezeichen-Männchen.

**Facility Management** (`fm.js`, FM1 Grundlagen Teil 1–3): Was ist FM? · Berufsbild & Einsatzbereiche · FM-Modell DIN EN 15221 · Vom Gebäudedienst zum FM-Prozess (GEFMA 650-2) · FM vs. Gebäudemanagement · Leistungsmodell · Funktionsmodell (RealFM) · Servicegliederung DIN 32736 & EN 15221.

Ein neues Fach: eigene `<fach>.js` mit Themenliste + Generatoren anlegen, in `index.html` einbinden und in `SUBJ` eintragen.

## Online stellen (GitHub Pages)

Settings → Pages → „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → Save. Nach ein bis zwei Minuten läuft die Seite unter `https://<benutzername>.github.io/<repo>/`.

Selbsttest: `node selftest.js` (braucht Playwright).
