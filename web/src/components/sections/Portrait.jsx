import Photo from "@/components/ui/Photo";
import Section from "@/components/ui/Section";
import TexteRiche from "@/components/ui/TexteRiche";

export default function Portrait({ section }) {
  return (
    <Section section={section}>
      <div className="grid items-center gap-8 md:grid-cols-4 md:gap-10">
        <Photo
          image={section.portrait}
          sizes="280px"
          className="mx-auto aspect-square w-56 rounded-full object-cover md:w-full"
        />
        <TexteRiche contenu={section.texte} className="gap-10 md:col-span-3 lg:columns-2" />
      </div>
    </Section>
  );
}
