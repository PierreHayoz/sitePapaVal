export default function FlecheCarrousel({ sens, className = "", ...props }) {
  const precedent = sens === "precedent";

  return (
    <button
      type="button"
      aria-label={precedent ? "Précédent" : "Suivant"}
      className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-marine text-white shadow-md transition-opacity hover:bg-nuit disabled:opacity-0 md:flex ${className}`}
      {...props}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
        <path d={precedent ? "M12.5 4l-6 6 6 6" : "M7.5 4l6 6-6 6"} />
      </svg>
    </button>
  );
}
