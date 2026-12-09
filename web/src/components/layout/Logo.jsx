import Image from "next/image";

export default function Logo({ onClick }) {
  return (
    <a href="#" onClick={onClick}>
      <Image
        src="/logo.svg"
        alt="Thérapie Brève"
        width={170}
        height={54}
        priority
        className="h-11 w-auto lg:h-13"
      />
    </a>
  );
}
