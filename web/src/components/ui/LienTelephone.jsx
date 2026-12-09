import { lienTelephone } from "@/lib/texte";

export default function LienTelephone({ numero, className = "" }) {
  if (!numero) return null;

  return (
    <a href={lienTelephone(numero)} className={`underline underline-offset-4 ${className}`}>
      {numero}
    </a>
  );
}
