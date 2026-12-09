import { urlImage } from "@/lib/strapi";

export default function Bandeau({ image }) {
  if (!image) return null;

  return (
    <div
      className="h-56 bg-cover bg-center md:h-96 md:bg-fixed"
      style={{ backgroundImage: `url("${urlImage(image, "large")}")` }}
    />
  );
}
