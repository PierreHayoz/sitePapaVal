const CONTENUS = ['api::page.page', 'api::reglage.reglage', 'api::message.message'];

module.exports = async function ouvrirLesContenusAuxEditeurs() {
  const editeur = await strapi.db.query('admin::role').findOne({ where: { code: 'strapi-editor' } });
  if (!editeur) return;

  const dejaOuvert = await strapi.db
    .query('admin::permission')
    .findOne({ where: { role: editeur.id, subject: CONTENUS[0] } });
  if (dejaOuvert) return;

  const actions = strapi
    .service('admin::permission')
    .actionProvider.values()
    .filter((action) => action.section === 'contentTypes');

  const permissions = strapi
    .service('admin::content-type')
    .getPermissionsWithNestedFields(actions)
    .filter((permission) => CONTENUS.includes(permission.subject));

  await strapi.service('admin::role').addPermissions(editeur.id, permissions);
};
