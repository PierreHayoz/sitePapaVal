import Photo from "./Photo";

export default function Carte({ titre, texte, image }) {
  return (
    <article className="grid h-full gap-5 rounded border border-current/25 p-5 md:grid-cols-2 md:gap-8">
      <Photo
        image={image}
        sizes="(min-width: 768px) 30vw, 90vw"
        className="aspect-[3/2] w-full rounded object-cover md:order-last"
      />
      <div>
        <h3 className="font-titre text-lg font-semibold uppercase leading-snug tracking-[1.5px]">
          {titre}
        </h3>
        {texte && <p className="mt-4">{texte}</p>}
      </div>
    </article>
  );
}
