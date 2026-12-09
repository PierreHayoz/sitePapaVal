import type { Schema, Struct } from '@strapi/strapi';

export interface BlocsCarte extends Struct.ComponentSchema {
  collectionName: 'components_blocs_carte';
  info: {
    displayName: 'Carte';
    icon: 'picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    texte: Schema.Attribute.Text;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocsListeIllustree extends Struct.ComponentSchema {
  collectionName: 'components_blocs_liste_illustree';
  info: {
    displayName: 'Photo et liste';
    icon: 'bulletList';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    lignes: Schema.Attribute.Text;
  };
}

export interface BlocsTexteTitre extends Struct.ComponentSchema {
  collectionName: 'components_blocs_texte_titre';
  info: {
    displayName: 'Titre et texte';
    icon: 'feather';
  };
  attributes: {
    texte: Schema.Attribute.Blocks;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsCartes extends Struct.ComponentSchema {
  collectionName: 'components_sections_cartes';
  info: {
    displayName: 'Cartes qui d\u00E9filent';
    icon: 'dashboard';
  };
  attributes: {
    cartes: Schema.Attribute.Component<'blocs.carte', true>;
    fond_bleu: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    nom_dans_le_menu: Schema.Attribute.String;
    photo_bandeau: Schema.Attribute.Media<'images'>;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsColonnes extends Struct.ComponentSchema {
  collectionName: 'components_sections_colonnes';
  info: {
    displayName: 'Colonnes de texte';
    icon: 'layout';
  };
  attributes: {
    colonnes: Schema.Attribute.Component<'blocs.texte-titre', true>;
    fond_bleu: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    nom_dans_le_menu: Schema.Attribute.String;
    photo_bandeau: Schema.Attribute.Media<'images'>;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsContact extends Struct.ComponentSchema {
  collectionName: 'components_sections_contact';
  info: {
    displayName: 'Formulaire de contact';
    icon: 'envelop';
  };
  attributes: {
    fond_bleu: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    nom_dans_le_menu: Schema.Attribute.String;
    photo_bandeau: Schema.Attribute.Media<'images'>;
    texte: Schema.Attribute.Blocks;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsListes extends Struct.ComponentSchema {
  collectionName: 'components_sections_listes';
  info: {
    displayName: 'Photos et listes';
    icon: 'bulletList';
  };
  attributes: {
    fond_bleu: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    groupes: Schema.Attribute.Component<'blocs.liste-illustree', true>;
    nom_dans_le_menu: Schema.Attribute.String;
    photo_bandeau: Schema.Attribute.Media<'images'>;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsPortrait extends Struct.ComponentSchema {
  collectionName: 'components_sections_portrait';
  info: {
    displayName: 'Portrait et texte';
    icon: 'user';
  };
  attributes: {
    fond_bleu: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    nom_dans_le_menu: Schema.Attribute.String;
    photo_bandeau: Schema.Attribute.Media<'images'>;
    portrait: Schema.Attribute.Media<'images'>;
    texte: Schema.Attribute.Blocks;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsTexteEtEncadre extends Struct.ComponentSchema {
  collectionName: 'components_sections_texte_et_encadre';
  info: {
    displayName: 'Texte et encadr\u00E9';
    icon: 'priceTag';
  };
  attributes: {
    blocs: Schema.Attribute.Component<'blocs.texte-titre', true>;
    fond_bleu: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    nom_dans_le_menu: Schema.Attribute.String;
    photo_bandeau: Schema.Attribute.Media<'images'>;
    texte_encadre: Schema.Attribute.Blocks;
    titre: Schema.Attribute.String & Schema.Attribute.Required;
    titre_encadre: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'blocs.carte': BlocsCarte;
      'blocs.liste-illustree': BlocsListeIllustree;
      'blocs.texte-titre': BlocsTexteTitre;
      'sections.cartes': SectionsCartes;
      'sections.colonnes': SectionsColonnes;
      'sections.contact': SectionsContact;
      'sections.listes': SectionsListes;
      'sections.portrait': SectionsPortrait;
      'sections.texte-et-encadre': SectionsTexteEtEncadre;
    }
  }
}
