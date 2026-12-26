import { PLANS } from "@/lib/billing/plans";

export const COMPARE = [
  ["Besplatne skripte za sve predmete",        true,  false],
  ["Discere — arhiva zadataka (2010.–danas)",   true,  false],
  ["Dostupnost 24/7 bez rasporeda",             true,  false],
  ["AI Profesor — razgovorni chat",             true,  false],
  ["Prijemni ispiti (MEF, FER, Pravni…)",       true,  false],
  ["Roditeljski dashboard",                     true,  false],
  ["Dostupno van Zagreba",                      true,  false],
  ["Praćenje napretka po temama",               true,  true],
  [`Počinje od ${PLANS.starter.priceLabel}`,                      true,  false],
];