import Conteneur from "@/components/ui/Conteneur";

export default function RetourEnHaut() {
  return (
    <div className="bg-ciel">
      <Conteneur className="flex justify-end py-1">
        <a
          href="#"
          aria-label="Retour en haut de la page"
          className="flex h-11 w-11 items-center justify-center text-marine hover:text-nuit"
        >
          <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M1 9l8-8 8 8" />
          </svg>
        </a>
      </Conteneur>
    </div>
  );
}
