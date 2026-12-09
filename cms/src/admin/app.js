if (!localStorage.getItem('strapi-admin-language')) {
  localStorage.setItem('strapi-admin-language', 'fr');
}

export default {
  config: {
    locales: ['fr'],
    tutorials: false,
    notifications: { releases: false },
    translations: {
      fr: {
        'Auth.form.welcome.title': 'Thérapie Brève',
        'Auth.form.welcome.subtitle': 'Connectez-vous pour modifier le site',
        'content-manager.plugin.name': 'Contenu du site',
        'global.content-manager': 'Contenu du site',
      },
    },
  },
  bootstrap() {},
};
