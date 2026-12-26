import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { SitePrice } from "@/components/SitePrice";
import { umamiAttrs } from "@/lib/track";

const SITE_URL = "https://forgedigitalesolutions.com";
const PAGE_URL = `${SITE_URL}/creation-site-web/`;

export const metadata: Metadata = {
  title: "Création de site web et d'application dans le Médoc",
  description:
    "Développeur indépendant dans le Médoc, je crée des sites et des applications adaptés à votre métier, sans formule toute faite. Devis gratuit en Gironde.",
  keywords: [
    "création site web Médoc",
    "créateur site internet Gironde",
    "création application web",
    "site internet artisan Médoc",
    "développeur site web Bassin d'Arcachon",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: PAGE_URL,
    siteName: "Forge Digitale Solutions",
    title: "Création de site web et d'application dans le Médoc",
    description:
      "Développeur indépendant dans le Médoc : sites internet et applications adaptés à votre métier. Pas de formule toute faite, on part de votre besoin.",
    images: [
      {
        url: `${SITE_URL}/blog/croissance-web.jpg`,
        width: 1200,
        height: 630,
        alt: "Création de sites web dans le Médoc, Forge Digitale Solutions",
      },
    ],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Création de site web et d'application",
  serviceType: "Création de site internet",
  description:
    "Conception de sites internet et d'applications sur-mesure pour les professionnels du Médoc et du Bassin d'Arcachon. Développement adapté au besoin de chaque client, par un développeur indépendant.",
  url: PAGE_URL,
  areaServed: [
    { "@type": "AdministrativeArea", name: "Médoc" },
    { "@type": "Place", name: "Bassin d'Arcachon" },
    { "@type": "AdministrativeArea", name: "Gironde" },
  ],
  provider: {
    "@id": `${SITE_URL}/#business`,
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "EUR",
    price: "500",
    description: "Création de site internet, à partir de 500 € TTC",
  },
};

export default function CreationSiteWebPage() {
  return (
    <div className="min-h-screen bg-bg pt-32 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: `${SITE_URL}/` },
          { name: "Création de site web", url: PAGE_URL },
        ]}
      />

      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <nav className="text-sm text-faint mb-8" aria-label="Fil d'Ariane">
          <Link href="/" className="hover:text-accent transition-colors">
            Accueil
          </Link>
          <span className="mx-2">/</span>
          <span className="text-soft">Création de site web</span>
        </nav>

        <header className="mb-10">
          <span className="text-accent font-mono font-bold tracking-widest uppercase text-xs mb-4 block">
            Création web &amp; applications
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-text-strong mb-6 leading-tight">
            Création de site web et d&rsquo;application dans le Médoc
          </h1>
        </header>

        <div className="space-y-6 text-lg text-soft leading-relaxed">
          <p>
            Je suis Anthony Marcelin, développeur indépendant installé dans
            le Médoc. Je crée des sites internet et des applications pour les
            professionnels et les particuliers de la région, jusqu&rsquo;au{" "}
            <Link
              href="/creation-site-web-bassin-arcachon/"
              className="text-accent hover:underline"
            >
              Bassin d&rsquo;Arcachon
            </Link>{" "}
            et à Bordeaux. Vous n&rsquo;avez pas affaire à une
            agence avec une chaîne d&rsquo;intermédiaires : la personne qui vous
            répond est celle qui développe votre projet.
          </p>

          <p>
            Je n&rsquo;ai pas de catalogue de packs dans lesquels vous faire
            entrer. Une activité a ses contraintes, et un site qui sert à quelque
            chose, c&rsquo;est un site qui colle à la vôtre. On commence donc
            toujours par en parler : ce que vous faites, à qui vous vous adressez,
            et ce que vous attendez vraiment d&rsquo;un site. À partir de là, je
            construis ce qui correspond, qu&rsquo;il s&rsquo;agisse d&rsquo;une
            simple vitrine pour présenter votre métier ou d&rsquo;une application
            taillée pour un besoin que les logiciels du marché ne couvrent pas.
          </p>

          <p>
            Un point auquel je tiens : la rapidité. Un beau site qui met trois
            secondes à s&rsquo;afficher fait fuir les visiteurs, et Google le
            relègue derrière les autres. Je développe des sites qui chargent vite,
            y compris sur téléphone. Le contenu est pensé à partir de votre
            activité réelle, pour que l&rsquo;on vous trouve quand on cherche
            votre métier dans le secteur.
          </p>

          <p>
            Si vous voulez aller plus loin une fois le site en ligne, je peux
            aussi m&rsquo;occuper de l&rsquo;hébergement, du nom de domaine et de
            la maintenance. Mais rien n&rsquo;est imposé.
          </p>
          <p>
            <SitePrice /> Une boutique en ligne ou une application se chiffre
            sur devis.
          </p>
          <p>
            Sur un site neuf, l&rsquo;option{" "}
            <Link href="/services/agent-ready/" className="text-accent hover:underline">
              Pack Agent Ready
            </Link>{" "}
            s&rsquo;ajoute au devis : +90 € TTC (Essentiel) ou +190 € TTC
            (Complet). Le ticket d&rsquo;entrée du site reste à partir de 500 € TTC.
          </p>
        </div>

        <section
          className="mt-12 p-6 rounded-lg bg-surface-card border border-default"
          aria-labelledby="exemple-demonstration"
        >
          <span className="inline-block mb-3 px-2 py-1 rounded text-xs font-mono font-bold uppercase tracking-widest text-accent border border-default">
            Démo fictive
          </span>
          <h2
            id="exemple-demonstration"
            className="text-2xl font-bold text-text-strong mb-4"
          >
            Exemple de démonstration (artisan fictif)
          </h2>
          <Image
            src="/projects/demo-couvreur-medoc-fictif.webp"
            alt="Capture du haut de page d'un site de démonstration pour un couvreur fictif du Médoc : titre, bouton de demande de devis et numéro de téléphone"
            width={1280}
            height={800}
            sizes="(max-width: 768px) 100vw, 720px"
            className="w-full h-auto rounded-md border border-default mb-4"
          />
          <div className="space-y-3 text-soft leading-relaxed">
            <p>
              Ce site de démonstration présente un couvreur fictif du Médoc :
              l&rsquo;entreprise, les coordonnées et les photos ne correspondent
              à aucun client réel.
            </p>
            <p>
              Vous y voyez ce que je présente à un artisan au début d&rsquo;un
              projet : la structure de la page, l&rsquo;appel à l&rsquo;action
              pour demander un devis et la zone d&rsquo;intervention.
            </p>
          </div>
          <a
            href="https://medoc-33-renov.vercel.app/"
            className="mt-4 inline-flex items-center gap-2 text-accent hover:underline"
          >
            Voir la démo fictive
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>

        <p className="mt-10 text-lg text-soft leading-relaxed">
            Pour une vitrine TPE dans le Médoc (ordre de prix, déroulement,
            zone) :{" "}
            <Link
              href="/creation-site-internet-medoc/"
              className="text-accent hover:underline"
            >
              création de site internet dans le Médoc
            </Link>
            .
          </p>
        <p className="mt-6 text-lg text-soft leading-relaxed">
          Vous vous mariez ? J&rsquo;ai une offre à part pour votre{" "}
          <Link
            href="/site-internet-mariage/"
            className="text-accent hover:underline"
          >
            site internet de mariage
          </Link>
          .
        </p>
        <div className="mt-12 p-6 rounded-lg bg-surface-card border border-default">
          <p className="text-muted text-sm mb-3">À lire avant de vous lancer</p>
          <ul className="space-y-2">
            <li>
              <Link
                href="/blog/croissance-web"
                className="text-accent hover:underline"
              >
                Un site web est-il utile à un artisan ? Ce que disent les études
              </Link>
            </li>
            <li>
              <Link
                href="/blog/fiche-google-artisans"
                className="text-accent hover:underline"
              >
                Fiche Google : à quoi elle sert et comment la créer
              </Link>
            </li>
          </ul>
        </div>

        <section className="mt-12 pt-8 border-t border-default">
          <p className="text-soft mb-6">
            Une idée, un site à refaire, ou juste une question ? Écrivez-moi.
          </p>
          <Link
            href="/#contact"
            {...umamiAttrs("quote-click", { place: "cta" })}
            className="btn-primary gap-2 px-6 py-3"
          >
            Demander un devis gratuit
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
