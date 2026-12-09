const chargerLeContenuDeDepart = require('../seed');
const appliquerLesLibelles = require('./libelles');
const ouvrirLesContenusAuxEditeurs = require('./droits');

function rafraichirLeSite() {
  const url = process.env.WEB_URL || 'http://localhost:3000';

  fetch(`${url}/api/revalidate`, {
    method: 'POST',
    headers: { 'x-revalidate-secret': process.env.REVALIDATE_SECRET },
  }).catch(() => {
    strapi.log.warn(`Impossible de prévenir le site (${url})`);
  });
}

async function envoyerParEmail(message) {
  if (!process.env.SMTP_HOST || !process.env.EMAIL_DESTINATAIRE) return;

  const nom = `${message.prenom || ''} ${message.nom}`.trim();

  try {
    await strapi
      .plugin('email')
      .service('email')
      .send({
        to: process.env.EMAIL_DESTINATAIRE,
        replyTo: message.email,
        subject: `Nouveau message de ${nom}`,
        text: [
          `Nom : ${nom}`,
          `E-mail : ${message.email}`,
          `Téléphone : ${message.telephone || 'non indiqué'}`,
          '',
          message.message,
        ].join('\n'),
      });
  } catch (erreur) {
    strapi.log.error(`E-mail non envoyé : ${erreur.message}`);
  }
}

module.exports = {
  register() {},

  async bootstrap() {
    await chargerLeContenuDeDepart();
    await appliquerLesLibelles();
    await ouvrirLesContenusAuxEditeurs();

    strapi.db.lifecycles.subscribe({
      models: ['api::message.message'],
      afterCreate(event) {
        envoyerParEmail(event.result);
      },
    });

    strapi.db.lifecycles.subscribe({
      models: ['api::page.page', 'api::reglage.reglage', 'plugin::upload.file'],
      afterCreate: rafraichirLeSite,
      afterUpdate: rafraichirLeSite,
      afterDelete: rafraichirLeSite,
    });
  },
};
