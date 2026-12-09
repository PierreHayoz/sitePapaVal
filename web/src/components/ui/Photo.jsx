import Image from "next/image";
import { urlImage } from "@/lib/strapi";

export default function Photo({ image, alt, ...props }) {
  if (!image) return null;

  return (
    <Image
      src={urlImage(image)}
      alt={alt ?? image.alternativeText ?? ""}
      width={props.fill ? undefined : image.width}
      height={props.fill ? undefined : image.height}
      {...props}
    />
  );
}
