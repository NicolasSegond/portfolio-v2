import { skills } from "./portfolio";

/** Chip colors per skill category — shared by the Skills tab and the project pages. */
export const catColors: Record<string, string> = {
  Languages: "bg-accent/15 text-accent", Frontend: "bg-[#E11D48]/15 text-[#E11D48]",
  Backend: "bg-[#EA580C]/15 text-[#EA580C]", Data: "bg-[#0284C7]/15 text-[#0284C7]",
  DevOps: "bg-[#059669]/15 text-[#059669]", "Infra & Auth": "bg-[#06B6D4]/15 text-[#06B6D4]",
  Monitoring: "bg-[#EC4899]/15 text-[#EC4899]", Outils: "bg-[#EAB308]/15 text-[#EAB308]",
  Mobile: "bg-[#8B5CF6]/15 text-[#A78BFA]", Desktop: "bg-[#64748B]/20 text-[#94A3B8]", Méthodes: "bg-[#14B8A6]/15 text-[#2DD4BF]",
};

/** Project techs that are not in the skills list (older or project-specific ones). */
const extraCategories: Record<string, string> = {
  "Framer Motion": "Frontend", Bootstrap: "Frontend",
  Flutter: "Mobile", Java: "Mobile", "Android Studio": "Mobile",
  SQLite: "Data", "SQL Server": "Data",
  "API REST": "Backend", MVC: "Backend", "API e-mail": "Backend",
  "C#": "Desktop", ".NET": "Desktop", "Windows Forms": "Desktop",
  Agile: "Méthodes", "User stories": "Méthodes", "Développement assisté par IA": "Méthodes", "Revue de code": "Méthodes",
};

const skillCategory: Record<string, string> = Object.fromEntries(
  Object.entries(skills).flatMap(([cat, items]) => items.map((t) => [t, cat])),
);

/** Category display order on project pages: what the app is built with first, infra last. */
const order = ["Frontend", "Mobile", "Desktop", "Backend", "Languages", "Data", "Infra & Auth", "DevOps", "Monitoring", "Outils", "Méthodes", "Autres"];

/** Groups a project's techs by category, e.g. { Frontend: ["React"], Backend: ["Symfony"] }. */
export function groupTech(tech: string[]): [string, string[]][] {
  const groups = new Map<string, string[]>();
  for (const t of tech) {
    const cat = skillCategory[t] ?? extraCategories[t] ?? "Autres";
    groups.set(cat, [...(groups.get(cat) ?? []), t]);
  }
  return [...groups].sort(([a], [b]) => order.indexOf(a) - order.indexOf(b));
}
