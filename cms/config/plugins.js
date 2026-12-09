module.exports = ({ env }) => {
  const plugins = {
    upload: {
      config: {
        security: {
          allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
        },
      },
    },
  };

  if (env('SMTP_HOST')) {
    plugins.email = {
      config: {
        provider: 'nodemailer',
        providerOptions: {
          host: env('SMTP_HOST'),
          port: env.int('SMTP_PORT', 587),
          secure: env.int('SMTP_PORT', 587) === 465,
          auth: {
            user: env('SMTP_USER'),
            pass: env('SMTP_PASSWORD'),
          },
        },
        settings: {
          defaultFrom: env('EMAIL_EXPEDITEUR', env('SMTP_USER')),
          defaultReplyTo: env('EMAIL_EXPEDITEUR', env('SMTP_USER')),
        },
      },
    };
  }

  return plugins;
};
