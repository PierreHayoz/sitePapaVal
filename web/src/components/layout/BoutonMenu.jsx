export default function BoutonMenu({ ouvert, onClick }) {
  return (
    <button
      type="button"
      aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
      aria-expanded={ouvert}
      onClick={onClick}
      className="absolute left-2 flex h-12 w-12 items-center justify-center text-marine sm:left-6 lg:hidden"
    >
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2">
        <path d={ouvert ? "M5 5l16 16M21 5L5 21" : "M3 7h20M3 13h20M3 19h20"} />
      </svg>
    </button>
  );
}
