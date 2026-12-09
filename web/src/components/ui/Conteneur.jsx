export default function Conteneur({ className = "", children }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}
