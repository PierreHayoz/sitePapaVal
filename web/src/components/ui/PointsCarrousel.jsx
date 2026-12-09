export default function PointsCarrousel({ total, actif, onChoisir }) {
  return (
    <div className="mt-5 flex justify-center gap-1">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Afficher l'élément ${i + 1}`}
          aria-current={i === actif}
          className="flex h-8 w-8 items-center justify-center"
          onClick={() => onChoisir(i)}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              i === actif ? "bg-marine" : "bg-nuit/20"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
