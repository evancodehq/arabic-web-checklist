// Small helpers for Arabic forms, search and lists. No dependencies.

const LATIN = (d) => String(d.codePointAt(0) & 0xf);

/** Arabic-Indic (٠-٩) and Persian (۰-۹) digits to 0-9. Run it before validating any number. */
export const toLatinDigits = (s) => String(s).replace(/[\u0660-\u0669\u06F0-\u06F9]/g, LATIN);

/**
 * A search key, not display text: "أحمد", "احمد" and "أَحْمَد" give the same key.
 * Index the key beside the original and run the same function on the query.
 */
export const searchKey = (s) =>
  toLatinDigits(s)
    .normalize("NFC")
    .replace(/[\u0640\u064B-\u065F\u0670]/g, "") // tatweel and diacritics
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

/** Yemeni mobile number to +9677XXXXXXXX, or null when it is not one. */
export const yemenMobile = (s) => {
  const digits = toLatinDigits(s).replace(/\D/g, "").replace(/^(?:00967|967|0)/, "");
  return /^7\d{8}$/.test(digits) ? `+967${digits}` : null;
};

const plural = new Intl.PluralRules("ar");
/** Arabic has six plural forms. `forms` uses the CLDR names; `other` is the fallback. */
export const arabicCount = (n, forms) => (forms[plural.select(n)] ?? forms.other).replace("{n}", String(n));
