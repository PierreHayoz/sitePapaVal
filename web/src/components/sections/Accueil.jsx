import Conteneur from "@/components/ui/Conteneur";
import Photo from "@/components/ui/Photo";

export default function Accueil({ titre, sous_titre, texte, image }) {
  return (
    <section className="relative isolate">
      <Photo image={image} fill priority sizes="100vw" className="-z-10 object-cover" />

      <Conteneur className="flex min-h-80 items-center py-10 md:min-h-[405px] md:justify-end md:py-16">
        <div className="max-w-md rounded bg-marine p-5 text-white shadow-lg md:p-6">
          <h1 className="font-titre text-lg font-semibold uppercase leading-snug tracking-[1.5px] md:text-xl">
            {titre}
          </h1>
          <p className="mt-4 font-titre text-lg font-semibold">{sous_titre}</p>
          <p className="mt-5 text-lg text-ciel">{texte}</p>
        </div>
      </Conteneur>
    </section>
  );
}
