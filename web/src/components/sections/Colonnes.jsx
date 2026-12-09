import BlocTexte from "@/components/ui/BlocTexte";
import Section from "@/components/ui/Section";

export default function Colonnes({ section }) {
  return (
    <Section section={section}>
      <div className="grid gap-10 md:grid-flow-col md:auto-cols-fr md:gap-12">
        {section.colonnes.map((colonne) => (
          <BlocTexte key={colonne.id} {...colonne} />
        ))}
      </div>
    </Section>
  );
}
