// Alle gegevens in dit bestand zijn fictief en dienen uitsluitend de conceptdemo.

export type Status = "correct" | "aandacht" | "ontbreekt" | "opgevraagd";

export const aanvragen = [
  {
    id: "van-dijk",
    kantoor: "Van Dijk & Partners Accountants B.V.",
    ontvangen: "Vandaag",
    vestigingen: 2,
    medewerkers: 24,
    status: "Controle nodig",
    interactief: true,
  },
  {
    id: "meijer",
    kantoor: "Accountantskantoor Meijer",
    ontvangen: "Gisteren",
    vestigingen: 1,
    medewerkers: 11,
    status: "Compleet",
    interactief: false,
  },
  {
    id: "noordland",
    kantoor: "Noordland Accountants",
    ontvangen: "11 juli",
    vestigingen: 3,
    medewerkers: 38,
    status: "Informatie ontbreekt",
    interactief: false,
  },
  {
    id: "de-wit",
    kantoor: "De Wit & Co Belastingadviseurs",
    ontvangen: "10 juli",
    vestigingen: 1,
    medewerkers: 9,
    status: "In afwachting van aanvrager",
    interactief: false,
  },
];

export const overzichtStats = [
  { label: "Nieuwe aanvragen", waarde: 4 },
  { label: "Onvolledig", waarde: 2 },
  { label: "Gereed voor beoordeling", waarde: 1 },
  { label: "In afwachting van aanvrager", waarde: 1 },
];

export const verwerkStappen = [
  "Formulier uitlezen",
  "Vestigingen herkennen",
  "Medewerkers controleren",
  "Gegevens vergelijken",
  "Dossier samenstellen",
];

export const organisatieVelden: {
  veld: string;
  waarde: string;
  bron: string;
  status: Status;
}[] = [
  { veld: "Kantoornaam", waarde: "Van Dijk & Partners Accountants B.V.", bron: "PDF p.1", status: "correct" },
  { veld: "KvK-nummer", waarde: "30123456", bron: "PDF p.1", status: "correct" },
  { veld: "Hoofdvestiging", waarde: "Maliebaan 42, Utrecht", bron: "PDF p.1", status: "correct" },
  { veld: "Nevenvestiging", waarde: "Zuidstedeweg 8, Nieuwegein", bron: "PDF p.1", status: "correct" },
  { veld: "Telefoon", waarde: "030 - 231 44 20", bron: "PDF p.1", status: "correct" },
  { veld: "Facturatie-e-mail", waarde: "finance@vandijkpartners.nl", bron: "PDF p.1", status: "correct" },
  { veld: "Facturatieadres", waarde: "Postbus 8123, 3503 RC Utrecht", bron: "PDF p.1", status: "correct" },
  { veld: "Medewerkers", waarde: "24", bron: "PDF p.2", status: "correct" },
  { veld: "FTE", waarde: "18,6", bron: "PDF p.2", status: "correct" },
  { veld: "Omzet (laatste boekjaar)", waarde: "€ 2.850.000", bron: "PDF p.2", status: "correct" },
  { veld: "Wta-vergunning", waarde: "Nee", bron: "PDF p.2", status: "correct" },
  { veld: "Internationaal netwerk", waarde: "Nee", bron: "PDF p.2", status: "correct" },
  { veld: "Kwaliteitsbepaler", waarde: "J. van Dijk RA", bron: "PDF p.3", status: "correct" },
  { veld: "Compliance officer", waarde: "—", bron: "PDF p.3", status: "ontbreekt" },
  { veld: "Handtekening", waarde: "Aanwezig", bron: "PDF p.4", status: "correct" },
  { veld: "Datum ondertekening", waarde: "—", bron: "PDF p.4", status: "ontbreekt" },
];

export type Professional = {
  naam: string;
  titel: string;
  functie: string;
  vestiging: string;
  email: string;
  bron: string;
  classificatie: string;
  status: Status;
};

export const professionals: Professional[] = [
  { naam: "Jan van Dijk", titel: "RA", functie: "Directeur / vennoot", vestiging: "Utrecht", email: "j.vandijk@vandijkpartners.nl", bron: "PDF p.3", classificatie: "Contributieplichtig", status: "correct" },
  { naam: "Pieter Hendriks", titel: "RA", functie: "Vennoot", vestiging: "Utrecht", email: "p.hendriks@vandijkpartners.nl", bron: "PDF p.3", classificatie: "Contributieplichtig", status: "correct" },
  { naam: "Laura Meijer", titel: "AA", functie: "Manager accountancy", vestiging: "Utrecht", email: "l.meijer@vandijkpartners.nl", bron: "PDF p.3", classificatie: "Contributieplichtig", status: "correct" },
  { naam: "Annemarie Visser", titel: "AA", functie: "Accountant", vestiging: "Nieuwegein", email: "a.visser@vandijkpartners.nl", bron: "PDF p.3", classificatie: "Contributieplichtig", status: "correct" },
  { naam: "Mark van den Berg", titel: "RB", functie: "Fiscalist", vestiging: "Utrecht", email: "m.vandenberg@vandijkpartners.nl", bron: "PDF p.3", classificatie: "Contributieplichtig", status: "correct" },
  { naam: "Sandra Willems", titel: "MSc", functie: "Fiscalist", vestiging: "Nieuwegein", email: "s.willems@vandijkpartners.nl", bron: "PDF p.3", classificatie: "Contributieplichtig", status: "correct" },
];

// Thomas staat in het Excel-bestand met titel RA, maar niet in de RA/AA-lijst van het formulier.
export const thomas: Professional = {
  naam: "Thomas de Groot",
  titel: "RA",
  functie: "Accountant",
  vestiging: "Amersfoort",
  email: "t.degroot@vandijkpartners.nl",
  bron: "Excel rij 9",
  classificatie: "Te bepalen",
  status: "aandacht",
};

export type Medewerker = {
  aanhef: string;
  voorletters: string;
  voornaam: string;
  tussenvoegsel: string;
  achternaam: string;
  email: string;
  functie: string;
  titels: string;
  nob: "Ja" | "Nee";
  kantoor: string;
  vestigingsplaats: string;
  status: Status;
  opmerking?: string;
};

export const overigeMedewerkers: Medewerker[] = [
  { aanhef: "De heer", voorletters: "T.", voornaam: "Thomas", tussenvoegsel: "de", achternaam: "Groot", email: "t.degroot@vandijkpartners.nl", functie: "Accountant", titels: "RA", nob: "Nee", kantoor: "Van Dijk & Partners", vestigingsplaats: "Amersfoort", status: "aandacht", opmerking: "Titel RA — mogelijk contributieplichtig" },
  { aanhef: "Mevrouw", voorletters: "S.", voornaam: "Sarah", tussenvoegsel: "", achternaam: "El Amrani", email: "s.elamrani@vandijkpartners.nl", functie: "Assistent-accountant", titels: "", nob: "Nee", kantoor: "Van Dijk & Partners", vestigingsplaats: "Amersfoort", status: "aandacht", opmerking: "Vestiging niet opgegeven op formulier" },
  { aanhef: "De heer", voorletters: "J.G.", voornaam: "Joost", tussenvoegsel: "van", achternaam: "Dijk", email: "j.vandijk@vandijkpartners.nl", functie: "Assistent-accountant", titels: "", nob: "Nee", kantoor: "Van Dijk & Partners", vestigingsplaats: "Utrecht", status: "aandacht", opmerking: "E-mailadres komt dubbel voor" },
  { aanhef: "Mevrouw", voorletters: "K.", voornaam: "Kim", tussenvoegsel: "", achternaam: "Jansen", email: "k.jansen@vandijkpartners.nl", functie: "Relatiebeheerder", titels: "", nob: "Nee", kantoor: "Van Dijk & Partners", vestigingsplaats: "Utrecht", status: "correct" },
  { aanhef: "De heer", voorletters: "R.", voornaam: "Ruben", tussenvoegsel: "", achternaam: "Smit", email: "r.smit@vandijkpartners.nl", functie: "Salarisadministrateur", titels: "", nob: "Nee", kantoor: "Van Dijk & Partners", vestigingsplaats: "Utrecht", status: "correct" },
  { aanhef: "Mevrouw", voorletters: "F.", voornaam: "Fatima", tussenvoegsel: "", achternaam: "Yilmaz", email: "f.yilmaz@vandijkpartners.nl", functie: "Fiscaal medewerker", titels: "LLM", nob: "Ja", kantoor: "Van Dijk & Partners", vestigingsplaats: "Utrecht", status: "correct" },
  { aanhef: "De heer", voorletters: "D.", voornaam: "Daan", tussenvoegsel: "", achternaam: "Bakker", email: "d.bakker@vandijkpartners.nl", functie: "Assistent-accountant", titels: "", nob: "Nee", kantoor: "Van Dijk & Partners", vestigingsplaats: "Nieuwegein", status: "correct" },
  { aanhef: "Mevrouw", voorletters: "E.", voornaam: "Els", tussenvoegsel: "van", achternaam: "Leeuwen", email: "e.vanleeuwen@vandijkpartners.nl", functie: "Officemanager", titels: "", nob: "Nee", kantoor: "Van Dijk & Partners", vestigingsplaats: "Utrecht", status: "correct" },
  { aanhef: "Mevrouw", voorletters: "N.", voornaam: "Nienke", tussenvoegsel: "de", achternaam: "Vries", email: "n.devries@vandijkpartners.nl", functie: "Assistent-accountant", titels: "", nob: "Nee", kantoor: "Van Dijk & Partners", vestigingsplaats: "Nieuwegein", status: "correct" },
  { aanhef: "De heer", voorletters: "B.", voornaam: "Bram", tussenvoegsel: "", achternaam: "Koster", email: "b.koster@vandijkpartners.nl", functie: "IT-medewerker", titels: "", nob: "Nee", kantoor: "Van Dijk & Partners", vestigingsplaats: "Utrecht", status: "correct" },
];

export const overigeMedewerkersTotaal = 18; // 10 getoond, 8 zonder bijzonderheden ingeklapt

export const vestigingen = [
  { plaats: "Utrecht", type: "Hoofdvestiging", adres: "Maliebaan 42, 3581 CP Utrecht", medewerkers: 15, bron: "PDF p.1", status: "correct" as Status },
  { plaats: "Nieuwegein", type: "Nevenvestiging", adres: "Zuidstedeweg 8, 3433 ZW Nieuwegein", medewerkers: 7, bron: "PDF p.1", status: "correct" as Status },
  { plaats: "Amersfoort", type: "Niet opgegeven", adres: "Aangetroffen in personeelsbestand (2 medewerkers)", medewerkers: 2, bron: "Excel", status: "aandacht" as Status },
];

export const contactpersonen = [
  { rol: "Contactpersoon lidmaatschap", naam: "Jan van Dijk RA", email: "j.vandijk@vandijkpartners.nl", bron: "PDF p.3", status: "correct" as Status },
  { rol: "Contactpersoon review", naam: "Laura Meijer AA", email: "l.meijer@vandijkpartners.nl", bron: "PDF p.3", status: "correct" as Status },
  { rol: "Compliance officer", naam: "—", email: "—", bron: "PDF p.3", status: "ontbreekt" as Status },
  { rol: "Kwaliteitsbepaler", naam: "Jan van Dijk RA", email: "j.vandijk@vandijkpartners.nl", bron: "PDF p.3", status: "correct" as Status },
];

export type SignaalId = "compliance" | "datum" | "dubbel-email" | "vestiging" | "classificatie";

export const signalen: {
  id: SignaalId;
  nr: number;
  titel: string;
  omschrijving: string;
  bron: string;
  actie: string;
  mailregel: string;
}[] = [
  {
    id: "compliance",
    nr: 1,
    titel: "Compliance officer ontbreekt",
    omschrijving: "Het veld ‘Compliance officer’ is niet ingevuld op het inschrijfformulier.",
    bron: "PDF p.3 · veld leeg",
    actie: "Informatie opvragen",
    mailregel: "naam en contactgegevens van de compliance officer",
  },
  {
    id: "datum",
    nr: 2,
    titel: "Datum ondertekening ontbreekt",
    omschrijving: "Het formulier bevat een handtekening, maar geen ondertekeningsdatum.",
    bron: "PDF p.4 · datumveld leeg",
    actie: "Informatie opvragen",
    mailregel: "datum van ondertekening van het inschrijfformulier",
  },
  {
    id: "dubbel-email",
    nr: 3,
    titel: "Dubbel e-mailadres",
    omschrijving: "j.vandijk@vandijkpartners.nl komt bij twee medewerkers voor.",
    bron: "PDF p.3 + Excel rij 14",
    actie: "Medewerkers vergelijken",
    mailregel: "bevestiging van het juiste e-mailadres van J. van Dijk",
  },
  {
    id: "vestiging",
    nr: 4,
    titel: "Onbekende vestigingsplaats",
    omschrijving: "Medewerker Sarah El Amrani is gekoppeld aan vestiging Amersfoort, maar deze vestiging is niet als hoofd- of nevenvestiging opgegeven.",
    bron: "Excel rij 7 · PDF p.1",
    actie: "Vestiging controleren",
    mailregel: "bevestiging van de vestigingsplaats van Sarah El Amrani",
  },
  {
    id: "classificatie",
    nr: 5,
    titel: "Mogelijk contributieplichtige medewerker",
    omschrijving: "Medewerker Thomas de Groot heeft de titel RA, maar staat niet in de lijst met RA- en AA-medewerkers op het inschrijfformulier.",
    bron: "Excel rij 9 · PDF p.3",
    actie: "Classificatie controleren",
    mailregel: "bevestiging of Thomas de Groot als contributieplichtige professional moet worden opgenomen",
  },
];

export const staffel = [
  { grens: "Minder dan 3 professionals", bedrag: 250, min: 0, max: 3 },
  { grens: "4 – 20 professionals", bedrag: 1250, min: 4, max: 20 },
  { grens: "21 – 50 professionals", bedrag: 2500, min: 21, max: 50 },
  { grens: "51 – 100 professionals", bedrag: 5000, min: 51, max: 100 },
  { grens: "Meer dan 100 professionals", bedrag: 10000, min: 101, max: Infinity },
];

export const uitvoerBestanden = [
  {
    naam: "Dossieroverzicht.pdf",
    type: "PDF",
    omschrijving: "Het volledige dossier in één document, klaar voor interne beoordeling.",
    inhoud: ["Organisatiegegevens", "Vestigingen", "Contactpersonen", "Professionals", "Uitgevoerde controles", "Openstaande opmerkingen"],
  },
  {
    naam: "Medewerkers_gecontroleerd.xlsx",
    type: "XLSX",
    omschrijving: "Opgeschoonde medewerkerslijst met één consistente kolomstructuur.",
    inhoud: ["Opgeschoonde medewerkerslijst", "Eén consistente kolomstructuur", "Duplicaten verwijderd of gemarkeerd"],
  },
  {
    naam: "Accounts_import.csv",
    type: "CSV",
    omschrijving: "Klaargezet voor verwerking of import in het bestaande systeem.",
    inhoud: ["Voornaam", "Achternaam", "E-mailadres", "Functie", "Titel", "NOB", "Kantoor", "Vestigingsplaats"],
  },
  {
    naam: "Controlelog.pdf",
    type: "PDF",
    omschrijving: "Verantwoording van iedere automatische en handmatige stap.",
    inhoud: ["Automatisch uitgelezen velden", "Uitgevoerde controles", "Handmatige wijzigingen", "Datum en gebruiker"],
  },
];

export const euro = (n: number) =>
  "€ " + new Intl.NumberFormat("nl-NL").format(n);
