import { ancreSection } from "./texte";

export function construireMenu(sections) {
  return sections
    .filter((section) => section.nom_dans_le_menu)
    .map((section) => ({
      href: "#" + ancreSection(section),
      label: section.nom_dans_le_menu,
    }));
}
