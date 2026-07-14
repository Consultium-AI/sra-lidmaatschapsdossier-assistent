# Lidmaatschapsdossier Assistent — SRA conceptdemo

Conceptdemo voor SRA (Team Vereniging & Relatiemanagement): het ontvangen
inschrijfformulier (PDF) en personeelsbestand (Excel) worden omgezet in één
gecontroleerd lidmaatschapsdossier. De software signaleert ontbrekende of
tegenstrijdige gegevens; de behandelaar beslist.

Alle gegevens zijn fictief. Geen koppeling met bestaande SRA-systemen.

## Starten

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Demoscript

1. **Lidmaatschapsaanvragen** — klik rechtsboven op *Nieuwe aanvraag verwerken*.
2. **Documenten uploaden** — klik beide vakken aan en start *Documenten verwerken*
   (verwerkingsanimatie van ± 3 seconden).
3. **Dossieroverzicht** — status *Controle nodig — 5 aandachtspunten*; klik
   *Bekijk 5 aandachtspunten*.
4. **Aandachtspunten** — signalen 1 en 2 gaan via *Informatie opvragen* (opent de
   conceptmail); signalen 3–5 hebben eigen vergelijk-/controlepanelen met besluitknoppen.
5. **Conceptmail** — *Markeren als verzonden* zet de resterende open punten op
   *Opgevraagd bij aanvrager*.
6. Zodra alle vijf signalen zijn beoordeeld, verandert de dossierstatus in
   *Gereed voor interne beoordeling* en toont **Dossier gereedmaken** de vier
   uitvoerbestanden (de CSV is echt downloadbaar).
7. *Demo herstarten* (rechtsboven) zet alles terug naar de beginstand.

De tab **Instapbijdrage** toont de openbare SRA-staffel en welke zes personen zijn
meegeteld — voegt u Thomas de Groot toe als professional, dan wordt de telling 7 en
blijft de bijdrage € 1.250 (staffel 4–20).
