export default function TitreSection({ className = "", children }) {
  return (
    <h2
      className={`text-center font-titre text-[1.375rem] font-semibold uppercase leading-snug tracking-[3px] md:text-[1.75rem] ${className}`}
    >
      {children}
    </h2>
  );
}
