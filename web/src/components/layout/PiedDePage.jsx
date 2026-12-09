import Image from "next/image";
import Conteneur from "@/components/ui/Conteneur";
import LienTelephone from "@/components/ui/LienTelephone";
import Photo from "@/components/ui/Photo";
import { lignes } from "@/lib/texte";
import RetourEnHaut from "./RetourEnHaut";

export default function PiedDePage({ pied_de_page_texte, pied_de_page_signature, code_qr, telephone }) {
  return (
    <footer>
      <Conteneur className="flex flex-col items-center gap-8 py-8 text-center md:flex-row md:text-left">
        <Image src="/monogramme.svg" alt="" width={80} height={80} />

        <p className="max-w-sm md:flex-1">{pied_de_page_texte}</p>

        <Photo image={code_qr} sizes="84px" className="h-21 w-21" />

        <p className="text-sm">
          {lignes(pied_de_page_signature).map((ligne) => (
            <span key={ligne} className="block">
              {ligne}
            </span>
          ))}
          <LienTelephone numero={telephone} />
        </p>
      </Conteneur>

      <RetourEnHaut />
    </footer>
  );
}
