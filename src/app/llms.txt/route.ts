import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";

export const dynamic = "force-dynamic";

const SITE_URL = "https://forgedigitalesolutions.com";

const STATIC_BODY = `# Forge Digitale Solutions

> Artisanat numérique à Saint-Laurent-Médoc (33112, Gironde). Création de sites web et d'applications pour TPE, artisans et PME du Médoc, du Bassin d'Arcachon et de Bordeaux. Anthony Marcelin, développeur full-stack (titre CDA). Contact : contact@forgedigitalesolutions.com, 06 45 65 96 96. Création de sites à partir de 500 € TTC. SIREN 100 857 838.

## Pages principales

- [Accueil](https://forgedigitalesolutions.com/) : services et présentation
- [Création de site web](https://forgedigitalesolutions.com/creation-site-web/) : sites et apps sur-mesure (à partir de 500 € TTC)
- [Création de site internet Médoc](https://forgedigitalesolutions.com/creation-site-internet-medoc/) : offre locale Médoc
- [Site web Bassin d'Arcachon](https://forgedigitalesolutions.com/creation-site-web-bassin-arcachon/) : offre Bassin
- [Site internet artisan Médoc](https://forgedigitalesolutions.com/site-internet-artisan-medoc/) : artisans et métiers de bouche
- [Site internet de mariage](https://forgedigitalesolutions.com/site-internet-mariage/) : programme, accès, hébergements et réponses des invités. 199 € TTC, tarif de lancement pour les 5 premiers couples, puis 249 € TTC
- [Maintenance de site web](https://forgedigitalesolutions.com/maintenance-site-web/) : hébergement, mises à jour, suivi
- [Zone d'intervention](https://forgedigitalesolutions.com/zone-intervention/) : Médoc, Bassin d'Arcachon, Bordeaux, modes de rendez-vous et horaires
- [Pack Agent Ready](https://forgedigitalesolutions.com/services/agent-ready/) : à partir de 190 € TTC. Formules, option site neuf et TVA : sur cette page.
- [Développeur Médoc](https://forgedigitalesolutions.com/developpeur-medoc/) : interventions locales
- [Installation Linux](https://forgedigitalesolutions.com/installation-linux/) : Linux Mint / forfait Renaissance (69 € TTC)
- [Montage PC](https://forgedigitalesolutions.com/montage-pc/) : montage PC sur-mesure (forfait 149 € TTC)
- [Rendez-vous atelier](https://forgedigitalesolutions.com/rendez-vous-saint-laurent-medoc/) : prise de rendez-vous
- [FAQ](https://forgedigitalesolutions.com/faq/) : questions fréquentes
- [Nos outils](https://forgedigitalesolutions.com/outils/) : logiciels édités par Forge Digitale Solutions
- [Blog](https://forgedigitalesolutions.com/blog/) : articles web, sécurité, Linux
- [Contact / devis](https://forgedigitalesolutions.com/#contact) : formulaire, téléphone, e-mail

## Réseaux

- [Instagram](https://www.instagram.com/forgedigitalesolutions/) : @forgedigitalesolutions
- [Facebook](https://www.facebook.com/profile.php?id=61577431918424)
- [LinkedIn](https://www.linkedin.com/company/forge-digitale-solutions/)

## Découverte machine

- [llms.txt](https://forgedigitalesolutions.com/llms.txt)
- [Sitemap](https://forgedigitalesolutions.com/sitemap.xml)
- [API catalog](https://forgedigitalesolutions.com/.well-known/api-catalog) : RFC 9727, aucune API REST publique
- [site.json](https://forgedigitalesolutions.com/api/public/site.json) : JSON public lecture seule (identité, contact, offre)
- [auth.md](https://forgedigitalesolutions.com/auth.md) : pas d'enregistrement agent / pas d'OAuth public
- [Agent skills](https://forgedigitalesolutions.com/.well-known/agent-skills/index.json) : index skills lecture seule
- [ARD ai-catalog](https://forgedigitalesolutions.com/.well-known/ai-catalog.json) : catalogue ressources

## Capacités agents (honnête)

- Pas de serveur MCP public, pas de carte A2A, pas d'OAuth agent.
- Contenu lisible via HTML, llms.txt, et négociation \`Accept: text/markdown\`.
- Contact humain uniquement pour devis et interventions.

## Légal

- [Mentions légales](https://forgedigitalesolutions.com/mentions-legales/)
- [CGV](https://forgedigitalesolutions.com/cgv/)
- [Confidentialité](https://forgedigitalesolutions.com/confidentialite/)

<!-- Robots IA autorisés : GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, etc. -->
<!-- Dernière mise à jour : 2026-12-26 -->
`;

const plainHeaders = {
  "Content-Type": "text/plain; charset=utf-8",
};

type BlogListDoc = {
  slug?: string | null;
  title?: string | null;
  metaDescription?: string | null;
  excerpt?: string | null;
};

async function blogSection(): Promise<string | null> {
  if (!process.env.DATABASE_URI || !process.env.PAYLOAD_SECRET) return null;
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "posts",
      overrideAccess: false,
      depth: 0,
      limit: 200,
      sort: "-publishedAt",
    });
    const docs = result.docs as BlogListDoc[];
    if (!docs.length) return null;

    const lines = ["## Blog", ""];
    for (const doc of docs) {
      const slug = doc.slug?.trim();
      if (!slug) continue;
      const title = (doc.title || slug).trim();
      const description = (
        doc.metaDescription ||
        doc.excerpt ||
        ""
      ).trim();
      const htmlUrl = `${SITE_URL}/blog/${slug}/`;
      const mdUrl = `${SITE_URL}/blog/${slug}.md`;
      lines.push(
        `- [${title}](${htmlUrl}): ${description || title}`,
      );
      lines.push(`  - Markdown: ${mdUrl}`);
    }
    if (lines.length <= 2) return null;
    return lines.join("\n");
  } catch (error) {
    console.error("llms.txt blog section unavailable", error);
    return null;
  }
}

export async function GET() {
  const blog = await blogSection();
  const body = blog
    ? `${STATIC_BODY.trimEnd()}\n\n${blog}\n`
    : `${STATIC_BODY.trimEnd()}\n`;
  return new NextResponse(body, { status: 200, headers: plainHeaders });
}
