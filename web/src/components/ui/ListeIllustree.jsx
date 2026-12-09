import { lignes } from "@/lib/texte";
import Photo from "./Photo";

export default function ListeIllustree({ lignes: texte, image, inverse }) {
  return (
    <div className="grid items-center gap-6 sm:grid-cols-3 sm:gap-10">
      <Photo
        image={image}
        sizes="(min-width: 640px) 300px, 90vw"
        className={`aspect-[3/2] w-full rounded object-cover ${inverse ? "sm:order-last" : ""}`}
      />
      <ul
        className={`space-y-1.5 text-center sm:col-span-2 ${inverse ? "sm:text-right" : "sm:text-left"}`}
      >
        {lignes(texte).map((ligne) => (
          <li key={ligne}>{ligne}</li>
        ))}
      </ul>
    </div>
  );
}
