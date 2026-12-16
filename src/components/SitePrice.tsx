import Link from "next/link";

// One wording for the price of a site, on every page that quotes it.
export const SITE_PRICE =
  "Un site d’une page, sans espace de mise à jour, coûte à partir de 500 € TTC. Une vitrine de 5 pages, avec un espace pour la mettre à jour vous-même, se situe le plus souvent entre 800 et 1 500 € TTC.";

export const SITE_PRICE_ANSWER = `${SITE_PRICE} Le devis est gratuit.`;

export const SITE_PRICE_FULL = `${SITE_PRICE} Le devis est gratuit et fixe le prix avant de commencer. TVA non applicable, article 293 B du CGI.`;

export function SitePrice() {
  return (
    <>
      {SITE_PRICE_FULL} Le détail est dans l&rsquo;article{" "}
      <Link
        href="/blog/prix-site-internet-artisan/"
        className="text-accent hover:underline"
      >
        Prix d&rsquo;un site internet d&rsquo;artisan
      </Link>
      .
    </>
  );
}
