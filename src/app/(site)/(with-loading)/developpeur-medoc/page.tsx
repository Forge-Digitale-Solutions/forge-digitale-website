import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { umamiAttrs } from "@/lib/track";

const SITE_URL = "https://forgedigitalesolutions.com";
const PAGE_URL = `${SITE_URL}/developpeur-medoc/`;

export const metadata: Metadata = {
  title: "Développeur web indépendant dans le Médoc",
  description:
    "Anthony Marcelin, développeur web indépendant au Médoc. Sites et applications sur-mesure en Gironde, un seul interlocuteur du devis à la mise en ligne.",
  keywords: [
    "développeur Médoc",
    "développeur web Bassin d'Arcachon",
    "développeur freelance Gironde",
    "développeur application sur-mesure",
    "développeur indépendant Bordeaux",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: PAGE_URL,
    siteName: "Forge Digitale Solutions",
    title: "Développeur web indépendant dans le Médoc",
    description:
      "Anthony Marcelin, développeur web indépendant dans le Médoc. Sites et applications sur-mesure pour les pros de Gironde, du devis à la mise en ligne.",
    images: [
      {
        url: `${SITE_URL}/images/about_picture.jpg`,
        width: 1200,
        height: 630,
        alt: "Développeur web dans le Médoc, Anthony Marcelin, Forge Digitale Solutions",
      },
    ],
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Forge Digitale Solutions, développeur web dans le Médoc",
  description:
    "Développeur web indépendant installé dans le Médoc, spécialisé dans la création de sites internet et d'applications sur-mesure pour les professionnels de la Gironde et du Bassin d'Arcachon.",
  url: PAGE_URL,
  areaServed: [
    { "@type": "AdministrativeArea", name: "Médoc" },
    { "@type": "Place", name: "Bassin d'Arcachon" },
    { "@type": "AdministrativeArea", name: "Gironde" },
  ],
  provider: {
    "@id": `${SITE_URL}/#business`,
  },
};

export default function DeveloppeurMedocPage() {
  return (
    <div className="min-h-screen bg-bg pt-32 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: `${SITE_URL}/` },
          { name: "Développeur dans le Médoc", url: PAGE_URL },
        ]}
      />

      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <nav className="text-sm text-faint mb-8" aria-label="Fil d'Ariane">
          <Link href="/" className="hover:text-accent transition-colors">
            Accueil
          </Link>
          <span className="mx-2">/</span>
          <span className="text-soft">Développeur dans le Médoc</span>
        </nav>

        <header className="mb-10">
          <span className="text-accent font-mono font-bold tracking-widest uppercase text-xs mb-4 block">
            Développeur indépendant
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-text-strong mb-6 leading-tight">
            Développeur web indépendant dans le Médoc et le Bassin
            d&rsquo;Arcachon
          </h1>
        </header>

        <div className="space-y-6 text-lg text-soft leading-relaxed">
          <p>
            Je suis Anthony Marcelin. Je développe des sites internet et
            des applications depuis le Médoc, pour les professionnels de la
            Gironde et du{" "}
            <Link
              href="/creation-site-web-bassin-arcachon/"
              className="text-accent hover:underline"
            >
              Bassin d&rsquo;Arcachon
            </Link>. Pas une agence, mais un
            développeur qui prend votre projet du début à la fin.
          </p>

          <p>
            Je suis titulaire du titre professionnel de Concepteur Développeur
            d&rsquo;Applications. J&rsquo;interviens sur le logiciel et le
            matériel : du développement jusqu&rsquo;à l&rsquo;hébergement.
          </p>

          <p>
            Travailler en indépendant, ce n&rsquo;est pas qu&rsquo;une question de
            statut. Je reste joignable, je réponds moi-même, et les décisions se
            prennent vite, sans vous faire passer d&rsquo;un service à
            l&rsquo;autre.
          </p>

          <p>
            Le plus souvent, tout commence par un site internet. Selon le besoin,
            ça peut aussi être une application adaptée à votre façon de
            travailler, quand un logiciel du marché ne fait pas l&rsquo;affaire.
            Je pars de ce que vous me décrivez, puis je propose ce qui
            correspond. Le détail de la prestation web est sur la page{" "}
            <Link
              href="/creation-site-web"
              className="text-accent hover:underline"
            >
              création de site web
            </Link>
            . Le cadre concret d&rsquo;une vitrine TPE dans le Médoc est sur{" "}
            <Link
              href="/creation-site-internet-medoc/"
              className="text-accent hover:underline"
            >
              création de site internet dans le Médoc
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-text-strong">
            Un développeur web près de Lesparre-Médoc
          </h2>
          <p>
            Je suis basé à Saint-Laurent-Médoc et j&rsquo;interviens à
            Lesparre-Médoc, Pauillac et Castelnau-de-Médoc. On travaille par
            téléphone, en visio, ou lors d&rsquo;un rendez-vous dans un lieu
            public.
          </p>

          <h3 className="text-xl font-bold text-text-strong">
            Des projets que j&rsquo;ai développés
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              La Délicieuse, à Cissac-Médoc : boutique en ligne d&rsquo;une
              épicerie fine.
            </li>
            <li>
              Charcuterie Campagnarde : site vitrine d&rsquo;un commerçant
              artisanal.
            </li>
            <li>
              Spawnzone : application mobile pour trouver des joueurs près de
              chez soi, disponible sur l&rsquo;App Store et Google Play.
            </li>
          </ul>

          <h3 className="text-xl font-bold text-text-strong">
            Prix et contact
          </h3>
          <p>
            Un site d&rsquo;une page coûte à partir de 500 € TTC. Une
            application se chiffre sur devis, gratuit.
          </p>
          <p>
            Téléphone :{" "}
            <a
              href="tel:+33645659696"
              {...umamiAttrs("phone-click", { place: "inline" })}
              className="text-accent hover:underline"
            >
              06 45 65 96 96
            </a>
            , du lundi au vendredi, de 8 h 30 à 18 h.
          </p>
        </div>

        <section className="mt-12 pt-8 border-t border-default">
          <p className="text-soft mb-6">
            Un projet en tête ? Décrivez-moi ce que vous imaginez. L&rsquo;échange
            et le devis ne coûtent rien.
          </p>
          <Link
            href="/#contact"
            {...umamiAttrs("quote-click", { place: "cta" })}
            className="btn-primary gap-2 px-6 py-3"
          >
            Me contacter
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
