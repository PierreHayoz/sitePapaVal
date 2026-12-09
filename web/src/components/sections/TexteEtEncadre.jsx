import BlocTexte from "@/components/ui/BlocTexte";
import Section from "@/components/ui/Section";
import TexteRiche from "@/components/ui/TexteRiche";
import TitreSection from "@/components/ui/TitreSection";

export default function TexteEtEncadre({ section }) {
  return (
    <Section section={section}>
      <div className="grid gap-12 md:grid-cols-4 md:gap-10">
        <div className="space-y-10 md:col-span-3">
          {section.blocs.map((bloc) => (
            <BlocTexte key={bloc.id} {...bloc} />
          ))}
        </div>

        <aside>
          <TitreSection>{section.titre_encadre}</TitreSection>
          <TexteRiche contenu={section.texte_encadre} className="mt-8" />
        </aside>
      </div>
    </Section>
  );
}
