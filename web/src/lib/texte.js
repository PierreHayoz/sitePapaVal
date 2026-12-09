export function lignes(texte) {
  return (texte ?? "")
    .split("\n")
    .map((ligne) => ligne.trim())
    .filter(Boolean);
}

export function lienTelephone(numero) {
  return "tel:" + numero.replace("(0)", "").replace(/[^\d+]/g, "");
}

export function ancre(texte) {
  return texte
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function ancreSection(section) {
  return ancre(section.nom_dans_le_menu || section.titre);
}
