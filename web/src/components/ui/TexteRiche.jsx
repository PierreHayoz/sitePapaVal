function EnLigne({ noeuds }) {
  return noeuds.map((noeud, i) => {
    if (noeud.type === "link") {
      return (
        <a key={i} href={noeud.url} className="underline underline-offset-4 hover:text-terre">
          <EnLigne noeuds={noeud.children} />
        </a>
      );
    }

    let contenu = noeud.text;
    if (noeud.bold) contenu = <strong>{contenu}</strong>;
    if (noeud.italic) contenu = <em>{contenu}</em>;
    if (noeud.underline) contenu = <u>{contenu}</u>;
    return <span key={i}>{contenu}</span>;
  });
}

function Bloc({ bloc }) {
  const contenu = <EnLigne noeuds={bloc.children} />;

  if (bloc.type === "heading") {
    return <h4 className="pt-2 font-titre font-semibold">{contenu}</h4>;
  }

  if (bloc.type === "quote") {
    return <blockquote className="border-l-4 border-current pl-4 italic">{contenu}</blockquote>;
  }

  if (bloc.type === "list") {
    const Liste = bloc.format === "ordered" ? "ol" : "ul";
    const puces = bloc.format === "ordered" ? "list-decimal" : "list-disc";
    return (
      <Liste className={`pl-6 ${puces}`}>
        {bloc.children.map((element, i) => (
          <li key={i}>
            <EnLigne noeuds={element.children} />
          </li>
        ))}
      </Liste>
    );
  }

  return <p>{contenu}</p>;
}

function estVide(bloc) {
  return bloc.type === "paragraph" && bloc.children.every((noeud) => !noeud.text?.trim());
}

export default function TexteRiche({ contenu, className = "" }) {
  if (!contenu?.length) return null;

  return (
    <div className={`space-y-4 ${className}`}>
      {contenu
        .filter((bloc) => !estVide(bloc))
        .map((bloc, i) => (
          <Bloc key={i} bloc={bloc} />
        ))}
    </div>
  );
}
