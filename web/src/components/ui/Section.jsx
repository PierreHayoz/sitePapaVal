import { ancreSection } from "@/lib/texte";
import Bandeau from "./Bandeau";
import Conteneur from "./Conteneur";
import TitreSection from "./TitreSection";

export default function Section({ section, large = false, children }) {
  const couleurs = section.fond_bleu ? "bg-marine text-brume" : "";

  return (
    <>
      <Bandeau image={section.photo_bandeau} />

      <section id={ancreSection(section)} className={`py-12 md:py-18 ${couleurs}`}>
        <Conteneur>
          <TitreSection>{section.titre}</TitreSection>
        </Conteneur>

        {large ? children : <Conteneur className="mt-8">{children}</Conteneur>}
      </section>
    </>
  );
}
