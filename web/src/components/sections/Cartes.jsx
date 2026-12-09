import Carrousel from "@/components/ui/Carrousel";
import Carte from "@/components/ui/Carte";
import Section from "@/components/ui/Section";

export default function Cartes({ section }) {
  return (
    <Section section={section} large>
      <div className="mx-auto mt-8 max-w-[90rem]">
        <Carrousel>
          {section.cartes.map((carte) => (
            <Carte key={carte.id} {...carte} />
          ))}
        </Carrousel>
      </div>
    </Section>
  );
}
