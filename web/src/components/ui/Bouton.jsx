export default function Bouton({ className = "", children, ...props }) {
  return (
    <button
      className={`rounded bg-ciel px-8 py-3.5 font-titre text-sm font-semibold uppercase tracking-[1.5px] text-nuit transition-colors hover:bg-white disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
