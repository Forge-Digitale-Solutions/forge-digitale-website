import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { umamiAttrs } from "@/lib/track";

const SITE_URL = "https://forgedigitalesolutions.com";
const PAGE_URL = `${SITE_URL}/site-internet-mariage/`;
const DEMO_URL = "https://mariage.forgedigitalesolutions.com";

const TITLE = "Site internet de mariage à 199 €, RSVP inclus";
const DESCRIPTION =
  "Un site de mariage créé pour vous : programme, accès, hébergements et réponses des invités dans un tableau. 3 modèles, 199 € TTC. Médoc, Bassin, Bordeaux.";
const LAUNCH_PRICE =
  "Tarif de lancement pour les 5 premiers couples, puis 249 € TTC. TVA non applicable, article 293 B du CGI.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: PAGE_URL,
    siteName: "Forge Digitale Solutions",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Site internet de mariage par Forge Digitale Solutions",
      },
    ],
  },
};

const models = [
  {
    slug: "vignes",
    name: "Vignes",
    text: "Classique, pour un domaine ou un château. De grandes photos et une typographie de faire-part.",
    alt: "Ouvrir le modèle Vignes, vu sur ordinateur : gravure verte d'un château et de ses vignes, avec les prénoms du couple sur un carton d'invitation blanc",
    altMobile: "Le même modèle Vignes sur téléphone",
  },
  {
    slug: "ocean",
    name: "Océan",
    text: "Clair et aéré, pour une fête à la plage ou sur le Bassin. Le programme se lit comme une frise.",
    alt: "Ouvrir le modèle Océan, vu sur ordinateur : page blanche, prénoms en fines lettres bleues, soleil jaune, vagues et photo d'un couple de dos sur une plage",
    altMobile: "Le même modèle Océan sur téléphone",
  },
  {
    slug: "soiree",
    name: "Soirée",
    text: "Contrasté, porté par la typographie. Il fonctionne même sans photo.",
    alt: "Ouvrir le modèle Soirée, vu sur ordinateur : fond sombre, prénoms en grandes lettres roses, boule à facettes et bouton rouge pour répondre",
    altMobile: "Le même modèle Soirée sur téléphone",
  },
];

const included = [
  "Une page avec le programme, les lieux et accès, les hébergements, la liste de cadeaux et les questions pratiques",
  "Le formulaire de réponse : présence, nombre de personnes, repas, allergies et petit mot, avec une date limite",
  "L'export des réponses dans un tableau",
  "Vos couleurs et vos photos sur le modèle choisi",
  "Un aller-retour de corrections avant la mise en ligne",
  "L'hébergement jusqu'à un an après la souscription",
  "Un site absent des résultats de Google",
];

const options = [
  "Version bilingue : +69 € TTC. Vous fournissez les textes traduits.",
  "Nom de domaine à vos prénoms, pour un an : +39 € TTC, selon disponibilité.",
  "Vos photos de couple, avant le mariage : +39 € TTC. Une galerie de 30 photos sur votre site.",
  "Après le mariage : +59 € TTC. Votre mot de remerciement et 30 photos de la fête, sur le même lien.",
  "Accès par mot de passe : +39 € TTC. Vous le donnez à vos invités avec le lien.",
  "Design sur mesure, à partir de votre faire-part : sur devis.",
];

const steps = [
  "Vous m'écrivez avec la date, le lieu et le modèle qui vous plaît.",
  "Je vous envoie un devis, puis la liste des textes et photos à préparer.",
  "Je crée le site, livré en 10 jours ouvrés après réception de vos textes et photos. Vous le relisez et je fais les corrections.",
  "Le site est en ligne : vous envoyez le lien et vos invités vous répondent.",
];

// Source unique : la FAQ affichée et le balisage FAQPage lisent ce tableau.
const faq = [
  {
    q: "Pourquoi ne pas utiliser un outil gratuit ?",
    a: "Mariages.net ou Joy conviennent si vous avez le temps de créer le site vous-mêmes. Ici, vous m'envoyez vos informations et je m'occupe du site. Vous avez un interlocuteur dans le Médoc, joignable par téléphone.",
  },
  {
    q: "Pourquoi 199 € alors que vos autres sites commencent à 500 € ?",
    a: "Le site de mariage part d'un modèle déjà prêt, tient sur une page et reste en ligne pour une durée limitée. Un site d'entreprise est conçu pour une activité et doit durer.",
  },
  {
    q: "Quand faut-il commander le site ?",
    a: "Dès que la date et le lieu sont fixés. Le site est livré en 10 jours ouvrés après réception de vos textes et photos. Prévoyez donc ce délai avant d'envoyer vos invitations.",
  },
  {
    q: "Le site remplace-t-il le faire-part ?",
    a: "C'est vous qui choisissez. Vous pouvez envoyer le lien seul, par message, ou l'imprimer sur un faire-part en papier.",
  },
  {
    q: "Que deviennent les réponses de nos invités ?",
    a: "Elles servent seulement à organiser votre mariage. Vous les récupérez dans un tableau, puis je les supprime 30 jours après la fête. Le champ allergies est facultatif.",
  },
  {
    q: "Pouvons-nous modifier le site nous-mêmes ?",
    a: "Non, il n'y a pas d'espace de modification. Un aller-retour de corrections est compris avant la mise en ligne. Un changement ensuite se voit au cas par cas, prix annoncé avant.",
  },
  {
    q: "Travaillez-vous seulement dans le Médoc ?",
    a: "Je suis basé à Saint-Laurent-Médoc. Tout peut se faire par téléphone ou en visio, donc le lieu du mariage importe peu.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Site internet de mariage",
  serviceType: "Création de site internet de mariage",
  description: DESCRIPTION,
  url: PAGE_URL,
  areaServed: ["Médoc", "Bassin d'Arcachon", "Bordeaux", "Gironde"].map(
    (name) => ({ "@type": "AdministrativeArea", name }),
  ),
  provider: { "@id": `${SITE_URL}/#business` },
  offers: {
    "@type": "Offer",
    priceCurrency: "EUR",
    price: "199",
    url: PAGE_URL,
    description: LAUNCH_PRICE,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const h2Class = "text-2xl font-bold text-text-strong mb-4";
const cardClass = "p-6 rounded-lg bg-surface-card border border-default";

function DemoNote({ id }: { id: string }) {
  return (
    <p id={id} className="mt-2 text-sm text-muted">
      * Couple, lieu et date fictifs.
    </p>
  );
}

function ContactButton() {
  return (
    <Link
      href="/#contact"
      {...umamiAttrs("quote-click", { place: "cta" })}
      className="btn-primary gap-2 px-6 py-3"
    >
      Parler de votre mariage
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export default function SiteInternetMariagePage() {
  return (
    <div className="min-h-screen bg-bg pt-32 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: `${SITE_URL}/` },
          { name: "Site internet de mariage", url: PAGE_URL },
        ]}
      />

      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <nav className="text-sm text-faint mb-8" aria-label="Fil d'Ariane">
          <Link href="/" className="hover:text-accent transition-colors">
            Accueil
          </Link>
          <span className="mx-2">/</span>
          <span className="text-soft">Site internet de mariage</span>
        </nav>

        <header className="mb-12">
          <span className="text-accent font-mono font-bold tracking-widest uppercase text-xs mb-4 block">
            Mariages
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-text-strong mb-6 leading-tight">
            Votre site internet de mariage
          </h1>
          <p className="mb-4 text-lg text-soft leading-relaxed">
            Vous vous mariez dans le Médoc ou sur le Bassin d&apos;Arcachon ? Je
            crée le site de votre mariage.
          </p>
          <p className="text-lg text-soft leading-relaxed">
            Un seul lien à envoyer à vos invités. Ils y trouvent le programme,
            les accès et où dormir, puis ils vous répondent en ligne. Vous
            récupérez toutes les réponses dans un tableau, prêt pour le traiteur.
          </p>
          <p className="mt-8 text-3xl font-bold text-accent">199 € TTC</p>
          <p className="mt-2 text-soft leading-relaxed">{LAUNCH_PRICE}</p>
          <p className="mt-1 text-soft leading-relaxed">
            Livré en 10 jours ouvrés après réception de vos textes et photos.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#demonstration"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-strong px-6 py-3 text-soft hover:bg-surface hover:text-text-strong transition-colors"
            >
              Voir la démonstration
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <ContactButton />
          </div>
        </header>

        <div className="space-y-14 text-soft leading-relaxed">
          <section
            id="demonstration"
            aria-labelledby="titre-demonstration"
            className={cardClass}
          >
            <h2 id="titre-demonstration" className={h2Class}>
              Un exemple de site de mariage
            </h2>
            <p className="mb-4">
              Parcourez le site comme le feraient vos invités. Essayez aussi le
              formulaire de réponse, rien n&apos;est enregistré.
            </p>
            <a
              href={DEMO_URL}
              aria-describedby="note-demo"
              className="inline-flex items-center gap-2 text-accent font-semibold underline underline-offset-4"
            >
              Ouvrir la démo*
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <DemoNote id="note-demo" />
          </section>

          <section aria-labelledby="titre-modeles">
            <h2 id="titre-modeles" className={h2Class}>
              Trois modèles au choix
            </h2>
            <p className="mb-8">
              Vous choisissez le modèle, je l&apos;adapte avec vos textes, vos
              informations, vos couleurs et vos photos. La mise en page reste
              celle du modèle.
            </p>
            <div className="space-y-10">
              {models.map((model) => (
                <article key={model.slug}>
                  <h3 className="text-xl font-semibold text-text-strong mb-2">
                    {model.name}
                  </h3>
                  <p className="mb-4">{model.text}</p>
                  <a
                    href={`${DEMO_URL}/#${model.slug}`}
                    aria-describedby="note-captures"
                    className="flex items-start gap-3 rounded-md"
                  >
                    <Image
                      src={`/projects/mariage-${model.slug}-bureau.webp`}
                      alt={model.alt}
                      width={1280}
                      height={800}
                      className="min-w-0 flex-[3.2] h-auto rounded-md border border-default"
                    />
                    <Image
                      src={`/projects/mariage-${model.slug}-mobile.webp`}
                      alt={model.altMobile}
                      width={390}
                      height={780}
                      className="hidden sm:block min-w-0 flex-1 h-auto rounded-md border border-default"
                    />
                    <span aria-hidden="true">*</span>
                  </a>
                </article>
              ))}
            </div>
            <DemoNote id="note-captures" />
          </section>

          <section aria-labelledby="titre-compris" className={cardClass}>
            <h2 id="titre-compris" className={h2Class}>
              Compris dans les 199 €
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="titre-options">
            <h2 id="titre-options" className={h2Class}>
              En option
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              {options.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="titre-deroulement">
            <h2 id="titre-deroulement" className={h2Class}>
              Comment ça se passe
            </h2>
            <ol className="list-decimal pl-5 space-y-2">
              {steps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="titre-region">
            <h2 id="titre-region" className={h2Class}>
              Se marier dans le Médoc ou sur le Bassin
            </h2>
            <p className="mb-4">
              Une partie de vos invités ne connaît sans doute pas la région.
              Voici ce que je vous conseille d&apos;indiquer sur votre site.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Venir dans le Médoc</strong> : en train, la ligne 42
                part de Bordeaux et va jusqu&apos;au Verdon-sur-Mer, en passant
                par Lesparre et Soulac-sur-Mer. Depuis l&apos;autre rive de
                l&apos;estuaire, deux bacs évitent le détour par Bordeaux :
                Royan - Le Verdon et Blaye - Lamarque. Les horaires changent
                selon la saison, vérifiez-les sur{" "}
                <a
                  href="https://www.gironde.fr/les-mobilites/les-bacs-girondins-ferries"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-4"
                >
                  la page des bacs du Département
                </a>
                .
              </li>
              <li>
                <strong>Venir sur le Bassin</strong> : le train relie Bordeaux à
                Arcachon et s&apos;arrête à Gujan-Mestras et à La Teste-de-Buch.
                Pour le Cap Ferret, des{" "}
                <a
                  href="https://bateliers-arcachon.com/navettes/arcachon-cap-ferret/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-4"
                >
                  navettes en bateau
                </a>{" "}
                partent d&apos;Arcachon.
              </li>
              <li>
                <strong>Où dormir</strong> : proposez plusieurs adresses près de
                la fête, à différents prix. Les offices de tourisme listent les
                hébergements{" "}
                <a
                  href="https://www.medoc-atlantique.com/tous-les-hebergements/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-4"
                >
                  du Médoc Atlantique
                </a>{" "}
                et{" "}
                <a
                  href="https://bassin-arcachon.com/ou-dormir/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-4"
                >
                  du Bassin d&apos;Arcachon
                </a>
                .
              </li>
            </ul>
            <p className="mt-4">
              Vous me donnez vos adresses et vos conseils, je les mets en page
              sur votre site.
            </p>
          </section>

          <section aria-labelledby="titre-questions">
            <h2 id="titre-questions" className={h2Class}>
              Vos questions
            </h2>
            <div className="space-y-6">
              {faq.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-xl font-semibold text-text-strong mb-2 text-balance">
                    {q}
                  </h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="titre-contact"
            className="pt-10 border-t border-default"
          >
            <h2 id="titre-contact" className={h2Class}>
              Vous vous mariez bientôt ?
            </h2>
            <p className="mb-6">
              Donnez-moi la date et le lieu, je vous réponds avec un devis.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-4">
              <ContactButton />
              <a
                href="tel:+33645659696"
                {...umamiAttrs("phone-click", { place: "cta" })}
                className="self-center py-2 text-accent font-semibold hover:underline"
              >
                06 45 65 96 96
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
