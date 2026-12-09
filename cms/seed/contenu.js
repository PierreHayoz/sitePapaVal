const texte = (segments) =>
  segments.map((segment) => {
    if (typeof segment === 'string') return { type: 'text', text: segment };
    if (segment.i) return { type: 'text', text: segment.i, italic: true };
    return { type: 'text', text: segment.b, bold: true };
  });

const p = (...segments) => ({ type: 'paragraph', children: texte(segments) });
const h = (titre) => ({ type: 'heading', level: 4, children: texte([titre]) });
const ul = (...lignes) => ({
  type: 'list',
  format: 'unordered',
  children: lignes.map((ligne) => ({ type: 'list-item', children: texte([ligne]) })),
});
const photo = (fichier, alt = '') => ({ fichier, alt });

const page = {
  titre: 'Thérapie Brève Systémique et Stratégique',
  sous_titre: 'Cabinet de Jean Cuénot / Lausanne',
  texte:
    'Basée sur le modèle de Palo Alto, la thérapie brève systémique et stratégique vise à réduire et apaiser la souffrance à l’aide d’une démarche non-jugeante et non-pathologisante.',
  image: photo('accueil-coquelicots.jpg', 'Champ de coquelicots rouges'),

  sections: [
    {
      __component: 'sections.cartes',
      titre: 'Pourquoi avoir recours à la thérapie brève ?',
      nom_dans_le_menu: 'Pourquoi ?',
      cartes: [
        {
          titre: 'Vous souffrez d’un problème et vous avez l’impression d’avoir tout essayé pour le régler',
          texte:
            'Plus vous cherchez des solutions, plus la situation s’aggrave. Vous avez le sentiment d’être dans une impasse et vous ne savez plus quoi faire, mais vous êtes déterminé·e à vous en sortir.',
          image: photo('situation-impasse.jpg'),
        },
        {
          titre: 'Éducation / Scolarité',
          texte:
            'Vous éprouvez des difficultés ou des conflits avec vos enfants que ce soit en matière éducative ou scolaire.',
          image: photo('situation-education.jpg'),
        },
        {
          titre: 'Relations professionnelles / Personnelles',
          texte:
            'Vous avez du mal à faire face à vos émotions, vous êtes insomniaque, angoissé·e. Vous vivez des conflits dans votre couple, au travail, vous êtes au bord du burn-out.',
          image: photo('situation-relations.jpg'),
        },
        {
          titre: 'École / social / santé',
          texte:
            'Vous travaillez dans le monde scolaire, du social ou de la santé. Vous avez des classes, des élèves, des patients qui vous mettent en échec. Les relations sont difficiles, voire conflictuelles avec des parents, des collègues. L’épuisement ou l’arrêt maladie vous guettent.',
          image: photo('situation-ecole-social-sante.jpg'),
        },
        {
          titre: 'Enfant / adolescent',
          texte:
            'Tu as des problèmes à la maison avec tes parents, tes frères et sœurs, à l’école avec tes professeurs, tes camarades, face à ton travail scolaire,… Tu te sens démotivé·e, harcelé·e, tu crains d’aller à l’école. Tu te sens seul·e, rejeté·e, tu as des problèmes de relation avec tes ami·e·s. Ça se passe mal dans tes études.',
          image: photo('situation-enfant-adolescent.jpg'),
        },
        {
          titre: 'Directions d’établissements',
          texte:
            'Vous exercez des fonctions dirigeantes au sein d’une école, vous faites partie de la direction, vous vous sentez en souffrance par rapport à des relations difficiles avec des collaborateurs, des parents des élèves. Vous avez l’impression d’être dans une impasse.',
          image: photo('situation-directions.jpg'),
        },
      ],
    },

    {
      __component: 'sections.colonnes',
      titre: 'La thérapie brève… en bref',
      nom_dans_le_menu: 'En bref',
      photo_bandeau: photo('bandeau-en-bref.jpg'),
      colonnes: [
        {
          titre: 'De quoi s’agit-il ?',
          texte: [
            p(
              'À la différence de la démarche psychothérapeutique qui analyse les problèmes sous l’angle de la pathologie individuelle et intervient en priorité sur le psychisme de la personne, la thérapie brève systémique et stratégique considère que la souffrance individuelle résulte des interactions dysfonctionnelles entre un individu et son contexte. Ainsi la démarche thérapeutique traite les relations problématiques et non une pathologie individuelle.'
            ),
            p(
              'La thérapie brève ne cherche pas l’origine du problème, mais plutôt ce qui contribue à l’entretenir ici et maintenant. Il s’agit de mettre à jour les différentes tentatives de solutions logiques et pleines de sens, mais qui n’ont pas permis de résoudre le problème, voir l’ont aggravé. Comme le dit Paul Watzlawick : « ',
              { i: 'Le problème, c’est la solution' },
              ' ».'
            ),
            p(
              'L’originalité et la force du modèle de Palo Alto est de proposer au patient de recourir à une approche paradoxale en prenant le contre-pied de ce qu’il a tenté jusqu’alors. C’est ce qu’on appelle : « ',
              { i: 'Faire un 180 degrés' },
              ' ».'
            ),
          ],
        },
        {
          titre: 'Comment cela se passe ?',
          texte: [
            p(
              'Si la démarche semble simple, les situations dans lesquelles on l’utilise sont complexes. Il n’y a pas de méthode toute faite car chaque cas est particulier et demande une approche spécifique.'
            ),
            p(
              'Dans un premier temps, il conviendra de comprendre quel est le problème du patient et de définir de la manière la plus concrète sa demande. Dans un deuxième temps, il s’agira pour le patient et l’intervenant d’identifier le plus précisément possible les différents moments au cours desquels le problème apparaît.'
            ),
            p(
              'À l’issue de chaque séance, l’intervenant proposera au patient des tâches à effectuer entre les séances. Cela constitue l’une des clés de la réussite de la thérapie, permettant un changement rapide et durable.'
            ),
            p(
              'Le processus se déroule sur une durée d’une dizaine de séances au maximum, d’environ une heure chacune, et une amélioration devrait être perceptible au bout de quelques séances déjà.'
            ),
          ],
        },
      ],
    },

    {
      __component: 'sections.listes',
      titre: 'Quelques types de problèmes',
      nom_dans_le_menu: 'Applications',
      photo_bandeau: photo('bandeau-applications.jpg'),
      groupes: [
        {
          lignes: [
            'Organisation, motivation, procrastination',
            'Concentration, troubles de l’attention avec ou sans hyperactivité (TDA/H)',
            'Optimiser sa mémoire, stratégies d’apprentissage',
            'Troubles « dys » : dyslexie, dyspraxie, dysgraphie, dysorthographie dyscalculie…',
          ].join('\n'),
          image: photo('problemes-1.jpg'),
        },
        {
          lignes: [
            'Stress, anxiété, ruminations',
            'Insomnies et troubles du sommeil',
            'Fatigue chronique, burn-out, dépression',
            'Hypersensibilité, humeur instable',
            'Émotions envahissantes et incontrôlables (colère, tristesse,…), dépression',
            'Pensées bizarres, TOC,…',
          ].join('\n'),
          image: photo('problemes-2.jpg'),
        },
        {
          lignes: [
            'Conflits parents-enfants, frères-soeurs',
            'Problème de couple',
            'Problèmes au travail, harcèlement moral',
            'Problèmes scolaires : décrochage, harcèlement, phobie scolaire',
            'Relations toxiques, manipulations, “pervers narcissiques”,…',
          ].join('\n'),
          image: photo('problemes-3.jpg'),
        },
      ],
    },

    {
      __component: 'sections.portrait',
      titre: 'Jean Cuénot, psychopraticien',
      nom_dans_le_menu: 'Le psychopraticien',
      fond_bleu: true,
      photo_bandeau: photo('bandeau-psychopraticien.jpg'),
      portrait: photo('portrait-jean-cuenot.jpg', 'Portrait de Jean Cuénot'),
      texte: [
        p(
          'Après avoir passé de longues années dans l’enseignement et avoir occupé plusieurs fonctions (enseignant, formateur d’adultes, doyen, directeur,…), j’ai choisi une nouvelle orientation professionnelle en me consacrant à la thérapie brève systémique.'
        ),
        p(
          'En effet, lors de mes différentes activités dans le cadre scolaire, j’ai trop souvent été confronté à de multiples formes de souffrance, que ce soient celles des adultes, des parents, des enseignants, des éducateurs ou celles des enfants, des élèves, des adolescents.'
        ),
        p(
          'Si dans certains cas, celles-ci étaient traitées de manière classique et efficace en ce sens qu’elles permettaient de résoudre le problème, dans d’autres situations, les mesures proposées n’arrangeaient rien, voire, l’aggravaient.'
        ),
        p(
          'Ayant découvert, il y a quelques années, l’approche systémique et interactionnelle, lors d’une formation, j’ai rapidement été convaincu qu’elle constituait une réponse intéressante et efficace.'
        ),
        p(
          'C’est pourquoi, je suis heureux de pouvoir proposer cette approche à celles et ceux qui ont l’impression d’avoir tout essayé en vain pour trouver une solution à leur problème.'
        ),
      ],
    },

    {
      __component: 'sections.texte-et-encadre',
      titre: 'Prestations',
      nom_dans_le_menu: 'Prestations et modalités',
      fond_bleu: true,
      photo_bandeau: photo('bandeau-prestations.jpg'),
      blocs: [
        {
          titre: 'Consultation individuelle ou en couple',
          texte: [
            p(
              'Vous éprouvez un problème récurrent dont vous souffrez de manière constante. Lors des consultations nous chercherons ensemble des pistes pour sortir de manière durable de ces cercles vicieux à l’aide du modèle de Palo Alto. Chaque séance dure environ 1 heure. Il faut compter un maximum d’environ 10 séances.'
            ),
          ],
        },
        {
          titre: 'Supervision',
          texte: [
            p(
              'Vous exercez des fonctions dirigeantes au sein d’une école, vous faites partie de la direction, vous vous sentez en souffrance par rapport à des relations difficiles avec des collaborateurs, des parents des élèves.'
            ),
            p('Vous avez l’impression d’être dans une impasse.'),
            h('Individuelle'),
            p('Vous choisissez de le faire en séance individuelle.'),
            p('Chaque séance dure environ 1 heure.'),
            h('Collective'),
            p('Il est aussi possible de le faire en groupe compris entre 4 personnes minimum et 8 maximum.'),
            p(
              'Chaque séance dure environ 1heure et demie. Il sera fixé d’entente avec les participants un nombre de séances compris en 4 et 6.'
            ),
          ],
        },
        {
          titre: 'Directions d’école',
          texte: [
            p('Vous êtes un·e professionnel·le de la relation d’aide ou de l’enseignement.'),
            p(
              'Vous souhaitez évoquer une situation dans laquelle vous avez l’impression d’être enfermé·e ou qui vous met en échec.'
            ),
          ],
        },
      ],
      titre_encadre: 'Modalités',
      texte_encadre: [
        h('Tarifs :'),
        p('Les séances peuvent voir lieu en présentiel ou en visioconférence.'),
        p({ i: 'Région : Lausanne et environ, Vaud, Valais.' }),
        p({ b: 'Séance de consultation :' }, ' CHF 100.-'),
        p({ b: 'Séance de supervision Individuelle :' }, ' CHF 100.- / (par) séance.'),
        p({ b: 'En groupe :' }, ' CHF 50.- / (par) personne.'),
        p('Les séances ne sont pas remboursées par les assurances.'),
      ],
    },

    {
      __component: 'sections.contact',
      titre: 'Contact',
      nom_dans_le_menu: 'Contact',
      fond_bleu: true,
      photo_bandeau: photo('bandeau-contact.jpg'),
      texte: [
        p({ b: 'Sur rendez-vous' }),
        ul('par mail : merci d’utiliser le formulaire de contact', 'ou par téléphone, au numéro ci-dessous'),
        p(
          'Il est conseillé de remplir le formulaire de contact afin d’avoir un petit entretien préalable de quelques minutes.'
        ),
      ],
    },
  ],
};

const reglages = {
  telephone: '+ 41 (0)78 250 40 03',
  titre_google: 'Thérapie brève systémique et stratégique à Lausanne ou en visio',
  description_google:
    'La thérapie brève peut vous aider à apaiser les souffrances relationnelles ou liées à des problèmes personnels, scolaires ou éducatifs.',
  pied_de_page_texte:
    'Consultations et supervisions individuelles ou collectives en thérapie brève systémique et stratégique',
  pied_de_page_signature: 'Jean Cuénot, Psychopraticien\nwww.therapiebreve.ch',
  code_qr: photo('code-qr.png', 'Code QR avec les coordonnées du cabinet'),
};

module.exports = { page, reglages };
