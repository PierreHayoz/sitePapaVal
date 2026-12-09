"use server";

import { envoyerMessage } from "@/lib/strapi";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function envoyerContact(etat, formulaire) {
  const champ = (nom) => String(formulaire.get(nom) ?? "").trim();

  if (champ("site_web")) {
    return { envoye: true };
  }

  const valeurs = {
    prenom: champ("prenom").slice(0, 100),
    nom: champ("nom").slice(0, 100),
    email: champ("email").slice(0, 200),
    telephone: champ("telephone").slice(0, 40),
    message: champ("message").slice(0, 5000),
  };

  const erreurs = {};
  if (!valeurs.nom) {
    erreurs.nom = "Merci d'indiquer votre nom.";
  }
  if (!valeurs.email) {
    erreurs.email = "Merci d'indiquer votre adresse e-mail.";
  } else if (!EMAIL.test(valeurs.email)) {
    erreurs.email = "Cette adresse e-mail semble incomplète.";
  }
  if (erreurs.nom || erreurs.email) {
    return { erreurs, valeurs };
  }

  const envoye = await envoyerMessage(valeurs).catch(() => false);
  if (!envoye) {
    return {
      valeurs,
      echec:
        "Votre message n'a pas pu être envoyé. Vous pouvez réessayer dans un instant ou appeler directement.",
    };
  }
  return { envoye: true };
}
