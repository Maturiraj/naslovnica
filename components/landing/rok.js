// Datumi rokova dolaze iz kalendara ispita, ne upisuju se ručno.
import calendar from "@/content/termini/matura-2027.json";

const NAZIVI = { prvi: "ljetni rok", drugi: "jesenski rok" };

function danasUZagrebu(now) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: calendar.timeZone }).format(now);
}

/** Prvi rok koji još nije završio ili null kad kalendar više nema budućih rokova. */
export function sljedeciRok(now = new Date()) {
  const danas = danasUZagrebu(now);
  const unos = Object.entries(calendar.sessions).find(([, rok]) => rok.exams[1] >= danas);
  if (!unos) return null;
  const [id, rok] = unos;
  const [pocetak] = rok.exams;
  return {
    naziv: NAZIVI[id],
    godina: Number(pocetak.slice(0, 4)),
    dana: Math.max(0, Math.round((Date.parse(pocetak) - Date.parse(danas)) / 864e5)),
    datum: new Intl.DateTimeFormat("hr-HR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(Date.parse(pocetak)),
  };
}
