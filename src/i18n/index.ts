import type { Language } from "../types/language.type";
import es from "./es";
import en from "./en";
import ca from "./ca";

/** Shape every locale must satisfy; `es` is the source of truth. */
export type Dictionary = typeof es;

const dictionaries: Record<Language, Dictionary> = { es, en, ca };

export const languages = Object.keys(dictionaries) as Language[];

/** Language of the site root (`/`), the one page with no `[lang]` param. */
export const rootLanguage: Language = "en";

export function resolveLang(param: string | undefined): Language {
    return (param as Language | undefined) ?? rootLanguage;
}

export function getTranslations(lang: Language): Dictionary {
    return dictionaries[lang];
}

/** Shared by every page under src/pages/[lang]/. */
export function getStaticPaths() {
    return languages.map((lang) => ({ params: { lang } }));
}
