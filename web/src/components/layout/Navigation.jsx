import LienMenu from "./LienMenu";

export default function Navigation({ menu }) {
  return (
    <nav className="hidden lg:block">
      <ul className="flex gap-6 xl:gap-12">
        {menu.map((lien) => (
          <li key={lien.href}>
            <LienMenu href={lien.href} className="text-xs">
              {lien.label}
            </LienMenu>
          </li>
        ))}
      </ul>
    </nav>
  );
}
