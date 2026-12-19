import type { Language } from "../types/language.type";
import type { Project } from "../types/project.type";
import es from "./projects_es";
import en from "./projects_en";
import ca from "./projects_ca";

const projectsByLang: Record<Language, Project[]> = { es, en, ca };

export function getProjects(lang: Language): Project[] {
    return projectsByLang[lang];
}
