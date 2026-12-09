import TexteRiche from "./TexteRiche";
import TitreBloc from "./TitreBloc";

export default function BlocTexte({ titre, texte }) {
  return (
    <div>
      <TitreBloc>{titre}</TitreBloc>
      <TexteRiche contenu={texte} className="mt-4" />
    </div>
  );
}
