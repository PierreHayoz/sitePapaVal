export default function LienMenu({ href, className = "", onClick, children }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`font-titre font-semibold uppercase tracking-[1.5px] text-marine transition-colors hover:text-terre ${className}`}
    >
      {children}
    </a>
  );
}
