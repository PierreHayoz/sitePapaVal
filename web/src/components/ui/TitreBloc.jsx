export default function TitreBloc({ className = "", children }) {
  return (
    <h3 className={`font-titre text-xl font-semibold leading-snug ${className}`}>
      {children}
    </h3>
  );
}
