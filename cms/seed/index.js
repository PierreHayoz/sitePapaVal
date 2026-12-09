const fs = require('fs');
const path = require('path');
const { page, reglages } = require('./contenu');

const DOSSIER_IMAGES = path.join(__dirname, 'images');
const NOM_JETON = 'Formulaire de contact du site';

async function televerser({ fichier, alt }) {
  const existant = await strapi.db.query('plugin::upload.file').findOne({ where: { name: fichier } });
  if (existant) return existant.id;

  const chemin = path.join(DOSSIER_IMAGES, fichier);
  const [image] = await strapi
    .plugin('upload')
    .service('upload')
    .upload({
      data: { fileInfo: { name: fichier, alternativeText: alt } },
      files: {
        filepath: chemin,
        originalFilename: fichier,
        mimetype: fichier.endsWith('.png') ? 'image/png' : 'image/jpeg',
        size: fs.statSync(chemin).size,
      },
    });
  return image.id;
}

async function remplacerLesPhotos(valeur) {
  if (Array.isArray(valeur)) {
    const resultat = [];
    for (const element of valeur) {
      resultat.push(await remplacerLesPhotos(element));
    }
    return resultat;
  }

  if (valeur && typeof valeur === 'object') {
    if (valeur.fichier) return televerser(valeur);

    const resultat = {};
    for (const cle in valeur) {
      resultat[cle] = await remplacerLesPhotos(valeur[cle]);
    }
    return resultat;
  }

  return valeur;
}

async function autoriserLaLecture(uid) {
  const permissions = strapi.db.query('plugin::users-permissions.permission');
  const role = await strapi.db.query('plugin::users-permissions.role').findOne({ where: { type: 'public' } });
  const action = `${uid}.find`;

  const existante = await permissions.findOne({ where: { action, role: role.id } });
  if (!existante) {
    await permissions.create({ data: { action, role: role.id } });
  }
}

async function creerLeJetonDuFormulaire() {
  const existant = await strapi.db.query('admin::api-token').findOne({ where: { name: NOM_JETON } });
  if (existant) return;

  const jeton = await strapi.service('admin::api-token').create({
    name: NOM_JETON,
    description: 'Utilisé par le site pour enregistrer les messages. Ne pas supprimer.',
    kind: 'content-api',
    type: 'custom',
    lifespan: null,
    permissions: ['api::message.message.create'],
  });

  strapi.log.info(`STRAPI_TOKEN_FORMULAIRE=${jeton.accessKey}`);

  const env = path.join(strapi.dirs.app.root, '..', 'web', '.env.local');
  if (fs.existsSync(env)) {
    fs.appendFileSync(env, `STRAPI_TOKEN_FORMULAIRE=${jeton.accessKey}\n`);
  }
}

module.exports = async function chargerLeContenuDeDepart() {
  const dejaCharge = await strapi.documents('api::page.page').findFirst();
  if (dejaCharge) return;

  await strapi.documents('api::page.page').create({ data: await remplacerLesPhotos(page) });
  await strapi.documents('api::reglage.reglage').create({ data: await remplacerLesPhotos(reglages) });

  await autoriserLaLecture('api::page.page');
  await autoriserLaLecture('api::reglage.reglage');
  await creerLeJetonDuFormulaire();

  strapi.log.info('Contenu de départ chargé');
};
