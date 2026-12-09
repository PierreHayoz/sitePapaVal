export default function Champ({ label, name, erreur, multiligne = false, className = "", ...props }) {
  const Saisie = multiligne ? "textarea" : "input";
  const idErreur = `erreur-${name}`;

  return (
    <div className={className}>
      <label htmlFor={name} className="block font-titre text-sm font-semibold">
        {label}
        {props.required && " *"}
      </label>
      <Saisie
        id={name}
        name={name}
        aria-invalid={Boolean(erreur)}
        aria-describedby={erreur ? idErreur : undefined}
        className="mt-1.5 block w-full rounded bg-white px-3.5 py-3 text-nuit outline-none ring-ciel focus:ring-4"
        {...props}
      />
      {erreur && (
        <p id={idErreur} className="mt-1.5 text-sm font-semibold text-terre">
          {erreur}
        </p>
      )}
    </div>
  );
}
