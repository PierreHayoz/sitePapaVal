"use client";

import { Children, useEffect, useRef, useState } from "react";
import FlecheCarrousel from "./FlecheCarrousel";
import PointsCarrousel from "./PointsCarrousel";

const DELAI = 7000;

export default function Carrousel({ children }) {
  const piste = useRef(null);
  const [actif, setActif] = useState(0);
  const [enPause, setEnPause] = useState(false);
  const total = Children.count(children);

  function allerA(index) {
    const carte = piste.current.children[index];
    if (!carte) return;
    const marge = (piste.current.clientWidth - carte.clientWidth) / 2;
    piste.current.scrollTo({ left: carte.offsetLeft - marge, behavior: "smooth" });
  }

  function trouverCarteActive() {
    const centre = piste.current.scrollLeft + piste.current.clientWidth / 2;
    const ecarts = Array.from(piste.current.children).map((carte) =>
      Math.abs(carte.offsetLeft + carte.clientWidth / 2 - centre)
    );
    setActif(ecarts.indexOf(Math.min(...ecarts)));
  }

  useEffect(() => {
    if (enPause || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const minuteur = setTimeout(() => allerA((actif + 1) % total), DELAI);
    return () => clearTimeout(minuteur);
  }, [actif, enPause, total]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setEnPause(true)}
      onMouseLeave={() => setEnPause(false)}
      onFocus={() => setEnPause(true)}
      onBlur={() => setEnPause(false)}
      onTouchStart={() => setEnPause(true)}
    >
      <ul
        ref={piste}
        onScroll={trouverCarteActive}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-[6%] pb-2 [scrollbar-width:none] md:gap-10 md:px-[20%] [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (carte) => (
          <li className="w-full shrink-0 snap-center">{carte}</li>
        ))}
      </ul>

      <FlecheCarrousel
        sens="precedent"
        className="left-4 lg:left-10"
        disabled={actif === 0}
        onClick={() => allerA(actif - 1)}
      />
      <FlecheCarrousel
        sens="suivant"
        className="right-4 lg:right-10"
        disabled={actif === total - 1}
        onClick={() => allerA(actif + 1)}
      />

      <PointsCarrousel total={total} actif={actif} onChoisir={allerA} />
    </div>
  );
}
