import { Montserrat, Raleway } from "next/font/google";
import { lireContenu } from "@/lib/strapi";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export async function generateMetadata() {
  const { reglages } = await lireContenu();
  const title = reglages.titre_google;
  const description = reglages.description_google ?? undefined;

  return {
    title,
    description,
    openGraph: { title, description, locale: "fr_CH", type: "website" },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${raleway.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
