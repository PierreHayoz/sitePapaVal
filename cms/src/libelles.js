const SECTION = {
  titre: ['Titre de la section', 'Affiché en grandes majuscules sur le site.'],
  nom_dans_le_menu: [
    'Nom dans le menu',
    'Le lien affiché dans le menu en haut du site. Laissez vide pour ne pas mettre cette section dans le menu.',
  ],
  fond_bleu: ['Fond bleu', 'Oui : fond bleu et texte clair. Non : fond gris clair.'],
  photo_bandeau: [
    'Grande photo au-dessus de la section',
    'Photo large affichée sur toute la largeur de l’écran, juste avant la section. Facultatif.',
  ],
};

const LIBELLES = {
  'api::page.page': {
    titre: ['Titre principal', 'Première ligne du bloc bleu en haut du site.'],
    sous_titre: ['Sous-titre', 'Deuxième ligne du bloc bleu.'],
    texte: ['Texte de présentation', 'Deux ou trois phrases au maximum.'],
    image: ['Grande photo du haut de page', 'Format paysage conseillé.'],
    sections: [
      'Sections de la page',
      'Chaque bloc est une section du site. Le bouton en bas de la liste en ajoute une, les flèches changent l’ordre.',
    ],
  },
  'api::reglage.reglage': {
    telephone: ['Numéro de téléphone', 'Affiché à côté du formulaire de contact et en bas de page.'],
    titre_google: ['Titre dans Google', 'Le titre sur lequel on clique dans les résultats de Google.'],
    description_google: ['Description dans Google', 'Les deux lignes sous le titre. 160 caractères au maximum.'],
    pied_de_page_texte: ['Bas de page : texte'],
    pied_de_page_signature: ['Bas de page : signature', 'Une information par ligne.'],
    code_qr: ['Code QR', 'Image carrée affichée en bas de page.'],
  },
  'api::message.message': {
    prenom: ['Prénom'],
    nom: ['Nom'],
    email: ['E-mail'],
    telephone: ['Téléphone'],
    message: ['Description du problème'],
    createdAt: ['Reçu le'],
  },
  'sections.cartes': {
    ...SECTION,
    cartes: ['Cartes', 'Elles défilent l’une après l’autre.'],
  },
  'sections.colonnes': {
    ...SECTION,
    colonnes: ['Colonnes', 'Affichées côte à côte sur grand écran. Deux colonnes conseillées.'],
  },
  'sections.listes': {
    ...SECTION,
    groupes: ['Groupes', 'Chaque groupe affiche une photo et une liste.'],
  },
  'sections.portrait': {
    ...SECTION,
    portrait: ['Portrait', 'Affiché dans un rond. Choisissez une photo où le visage est au centre.'],
    texte: ['Texte'],
  },
  'sections.texte-et-encadre': {
    ...SECTION,
    blocs: ['Blocs de texte', 'Affichés l’un sous l’autre, à gauche.'],
    titre_encadre: ['Titre de la colonne de droite'],
    texte_encadre: ['Texte de la colonne de droite', 'Par exemple les tarifs.'],
  },
  'sections.contact': {
    ...SECTION,
    texte: ['Texte à côté du formulaire', 'Le numéro de téléphone se modifie dans « 2. Réglages ».'],
  },
  'blocs.carte': {
    titre: ['Titre'],
    texte: ['Texte'],
    image: ['Photo'],
  },
  'blocs.texte-titre': {
    titre: ['Titre'],
    texte: ['Texte'],
  },
  'blocs.liste-illustree': {
    lignes: ['Liste', 'Un élément par ligne.'],
    image: ['Photo'],
  },
};

function traduire(configuration, libelles) {
  for (const champ in libelles) {
    const [label, description = ''] = libelles[champ];
    const meta = configuration.metadatas[champ];
    if (!meta) continue;

    meta.edit = { ...meta.edit, label, description };
    meta.list = { ...meta.list, label };
  }

  if (configuration.metadatas.titre) {
    configuration.settings.mainField = 'titre';
  }
}

module.exports = async function appliquerLesLibelles() {
  const types = strapi.plugin('content-manager').service('content-types');
  const composants = strapi.plugin('content-manager').service('components');

  for (const uid in LIBELLES) {
    const estUnType = uid.startsWith('api::');
    const service = estUnType ? types : composants;
    const modele = estUnType ? types.findContentType(uid) : composants.findComponent(uid);

    const { settings, metadatas, layouts } = await service.findConfiguration(modele);
    const configuration = { settings, metadatas, layouts };
    traduire(configuration, LIBELLES[uid]);

    if (uid === 'api::message.message') {
      layouts.list = ['createdAt', 'prenom', 'nom', 'email', 'telephone'];
      settings.mainField = 'nom';
      settings.defaultSortBy = 'createdAt';
      settings.defaultSortOrder = 'DESC';
    }

    await service.updateConfiguration(modele, configuration);
  }
};
