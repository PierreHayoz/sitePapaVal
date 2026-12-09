import FormulaireContact from "@/components/ui/FormulaireContact";
import LienTelephone from "@/components/ui/LienTelephone";
import Section from "@/components/ui/Section";
import TexteRiche from "@/components/ui/TexteRiche";

export default function Contact({ section, telephone }) {
  return (
    <Section section={section}>
      <div className="grid gap-10 md:grid-cols-3 md:gap-12">
        <div>
          <TexteRiche contenu={section.texte} />
          <LienTelephone
            numero={telephone}
            className="mt-6 block font-titre text-xl font-semibold hover:opacity-80"
          />
        </div>

        <div className="md:col-span-2">
          <FormulaireContact />
        </div>
      </div>
    </Section>
  );
}
