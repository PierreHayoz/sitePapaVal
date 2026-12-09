import EnTete from "@/components/layout/EnTete";
import LienEvitement from "@/components/layout/LienEvitement";
import PiedDePage from "@/components/layout/PiedDePage";
import Accueil from "@/components/sections/Accueil";
import Cartes from "@/components/sections/Cartes";
import Colonnes from "@/components/sections/Colonnes";
import Contact from "@/components/sections/Contact";
import Listes from "@/components/sections/Listes";
import Portrait from "@/components/sections/Portrait";
import TexteEtEncadre from "@/components/sections/TexteEtEncadre";
import { construireMenu } from "@/lib/menu";
import { lireContenu } from "@/lib/strapi";

const SECTIONS = {
  "sections.cartes": Cartes,
  "sections.colonnes": Colonnes,
  "sections.listes": Listes,
  "sections.portrait": Portrait,
  "sections.texte-et-encadre": TexteEtEncadre,
  "sections.contact": Contact,
};

export default async function Page() {
  const { page, reglages } = await lireContenu();

  return (
    <>
      <LienEvitement />
      <EnTete menu={construireMenu(page.sections)} />

      <main id="contenu">
        <Accueil {...page} />

        {page.sections.map((section) => {
          const Composant = SECTIONS[section.__component];
          return (
            <Composant
              key={`${section.__component}-${section.id}`}
              section={section}
              telephone={reglages.telephone}
            />
          );
        })}
      </main>

      <PiedDePage {...reglages} />
    </>
  );
}
