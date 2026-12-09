import Conteneur from "@/components/ui/Conteneur";
import LienMenu from "./LienMenu";

export default function MenuMobile({ menu, onFermer }) {
  return (
    <nav className="border-t border-marine/15 bg-brume lg:hidden">
      <Conteneur className="py-2">
        <ul>
          {menu.map((lien) => (
            <li key={lien.href}>
              <LienMenu href={lien.href} onClick={onFermer} className="block py-3.5 text-sm">
                {lien.label}
              </LienMenu>
            </li>
          ))}
        </ul>
      </Conteneur>
    </nav>
  );
}
