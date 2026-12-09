"use client";

import { useActionState } from "react";
import { envoyerContact } from "@/app/actions";
import Bouton from "./Bouton";
import Champ from "./Champ";

export default function FormulaireContact() {
  const [etat, action, enCours] = useActionState(envoyerContact, {});
  const valeurs = etat.valeurs ?? {};
  const erreurs = etat.erreurs ?? {};

  if (etat.envoye) {
    return (
      <div role="status" className="rounded bg-ciel px-6 py-8 text-nuit">
        <p className="font-titre text-lg font-semibold">Merci, votre message est bien parti.</p>
        <p className="mt-2">Vous recevrez une réponse dès que possible.</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <Champ label="Prénom" name="prenom" autoComplete="given-name" defaultValue={valeurs.prenom} />
      <Champ
        label="Nom"
        name="nom"
        required
        autoComplete="family-name"
        defaultValue={valeurs.nom}
        erreur={erreurs.nom}
      />
      <Champ
        label="E-mail"
        name="email"
        type="email"
        required
        autoComplete="email"
        defaultValue={valeurs.email}
        erreur={erreurs.email}
      />
      <Champ
        label="Téléphone"
        name="telephone"
        type="tel"
        autoComplete="tel"
        defaultValue={valeurs.telephone}
      />
      <Champ
        label="Description brève du problème"
        name="message"
        multiligne
        rows={6}
        defaultValue={valeurs.message}
        className="sm:col-span-2"
      />

      <input name="site_web" tabIndex={-1} autoComplete="off" className="hidden" />

      <div className="sm:col-span-2">
        {etat.echec && (
          <p role="alert" className="mb-4 font-semibold text-terre">
            {etat.echec}
          </p>
        )}
        <Bouton type="submit" disabled={enCours}>
          {enCours ? "Envoi en cours" : "Envoyer"}
        </Bouton>
        <p className="mt-3 text-sm opacity-80">Les champs marqués d&apos;un * sont obligatoires.</p>
      </div>
    </form>
  );
}
