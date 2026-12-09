import { cacheLife, cacheTag } from "next/cache";

const STRAPI_URL = process.env.STRAPI_URL ?? "http://localhost:1337";

export const TAG_CONTENU = "contenu";

const REQUETE_PAGE = [
  "populate[image]=true",
  "populate[sections][on][sections.cartes][populate][photo_bandeau]=true",
  "populate[sections][on][sections.cartes][populate][cartes][populate]=*",
  "populate[sections][on][sections.colonnes][populate]=*",
  "populate[sections][on][sections.listes][populate][photo_bandeau]=true",
  "populate[sections][on][sections.listes][populate][groupes][populate]=*",
  "populate[sections][on][sections.portrait][populate]=*",
  "populate[sections][on][sections.texte-et-encadre][populate]=*",
  "populate[sections][on][sections.contact][populate]=*",
].join("&");

async function lire(chemin) {
  const reponse = await fetch(`${STRAPI_URL}/api/${chemin}`);
  if (!reponse.ok) {
    throw new Error(`Strapi a répondu ${reponse.status} pour /api/${chemin}`);
  }
  const { data } = await reponse.json();
  return data;
}

export async function lireContenu() {
  "use cache";
  cacheTag(TAG_CONTENU);
  cacheLife("hours");

  const [page, reglages] = await Promise.all([
    lire(`page?${REQUETE_PAGE}`),
    lire("reglage?populate=*"),
  ]);
  return { page, reglages };
}

export function urlImage(image, taille) {
  const chemin = image.formats?.[taille]?.url ?? image.url;
  return chemin.startsWith("http") ? chemin : STRAPI_URL + chemin;
}

export async function envoyerMessage(message) {
  const reponse = await fetch(`${STRAPI_URL}/api/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.STRAPI_TOKEN_FORMULAIRE}`,
    },
    body: JSON.stringify({ data: message }),
  });
  return reponse.ok;
}
