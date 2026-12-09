"use client";

import { useState } from "react";
import Conteneur from "@/components/ui/Conteneur";
import BoutonMenu from "./BoutonMenu";
import Logo from "./Logo";
import MenuMobile from "./MenuMobile";
import Navigation from "./Navigation";

export default function EnTete({ menu }) {
  const [ouvert, setOuvert] = useState(false);
  const fermer = () => setOuvert(false);

  return (
    <header className="sticky top-0 z-40 bg-brume/95 backdrop-blur-sm">
      <Conteneur className="relative flex h-20 items-center justify-center lg:h-25 lg:justify-between">
        <BoutonMenu ouvert={ouvert} onClick={() => setOuvert(!ouvert)} />
        <Logo onClick={fermer} />
        <Navigation menu={menu} />
      </Conteneur>

      {ouvert && <MenuMobile menu={menu} onFermer={fermer} />}
    </header>
  );
}
