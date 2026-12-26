"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Facebook, Linkedin } from "lucide-react";
import { NewsletterForm } from "@/components/NewsletterForm";
import { umamiAttrs } from "@/lib/track";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg border-t border-default pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-12 mb-16">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-text-strong">
              Forge <span className="text-accent">Digitale Solutions</span>
            </h2>
            <p className="text-soft text-sm leading-relaxed">
              Création de sites internet dans le Médoc.
              <br />
              Solutions web sur-mesure et expertise hardware haute performance.
            </p>

            <div className="pt-4 mt-4 border-t border-default text-xs text-faint">
              <p>EI Anthony Marcelin</p>
              <p>SIREN : 100 857 838</p>
            </div>
          </div>

          <div>
            <h3 className="text-text-strong font-bold mb-6">Services</h3>
            <ul className="space-y-3 text-sm text-soft">
              <li>
                <Link
                  href="/creation-site-web"
                  aria-label="Création de site web et d'applications"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Création Site Web
                </Link>
              </li>
              <li>
                <Link
                  href="/site-internet-mariage/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Site de mariage
                </Link>
              </li>
              <li>
                <Link
                  href="/maintenance-site-web"
                  aria-label="Maintenance et hébergement de site web"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Maintenance Site Web
                </Link>
              </li>
              <li>
                <Link
                  href="/services/agent-ready"
                  aria-label="Pack Agent Ready, site lisible par les assistants"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Pack Agent Ready
                </Link>
              </li>
              <li>
                <Link
                  href="/montage-pc"
                  aria-label="Montage PC sur-mesure et gamer"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Montage PC Gamer
                </Link>
              </li>
              <li>
                <Link
                  href="/installation-linux"
                  aria-label="Installation Linux et forfait Renaissance"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Installation Linux
                </Link>
              </li>
              <li>
                <Link
                  href="/developpeur-medoc"
                  aria-label="Développeur web indépendant dans le Médoc"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Développeur dans le Médoc
                </Link>
              </li>
              <li>
                <Link
                  href="/faq/"
                  aria-label="FAQ"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/rendez-vous-saint-laurent-medoc/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Rendez-vous
                </Link>
              </li>
              <li>
                <Link
                  href="/zone-intervention/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Zone d&apos;intervention
                </Link>
              </li>
              <li>
                <Link
                  href="/creation-site-web-bassin-arcachon/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Site web Bassin d&apos;Arcachon
                </Link>
              </li>
              <li>
                <Link
                  href="/site-internet-artisan-medoc/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Site internet artisan
                </Link>
              </li>
              <li>
                <Link
                  href="/creation-site-internet-medoc/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Création site internet Médoc
                </Link>
              </li>
              <li>
                <Link
                  href="/#realisations"
                  aria-label="Voir les réalisations et projets complétés"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Réalisations
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-text-strong font-bold mb-6">Liens Utiles</h3>
            <ul className="space-y-3 text-sm text-soft">
              <li>
                <Link
                  href="/outils/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Nos outils
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Le Blog Tech
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/arnaque-phishing-email/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Arnaque phishing
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/croissance-web/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Croissance web
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/fiche-google-artisans/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Fiche Google artisans
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/gestionnaire-mots-de-passe/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Gestionnaire de mots de passe
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/sauvegarde-automatique-linux/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Sauvegarde Linux
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/sauvegarde-donnees/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Sauvegarde des données
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/site-web-ou-reseaux-sociaux/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Site web ou réseaux
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/whatsapp-business-artisans-commercants/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  WhatsApp Business
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/facturation-electronique/"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Facturation électronique
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  À Propos
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  {...umamiAttrs("quote-click", { place: "footer" })}
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Demander un Devis
                </Link>
              </li>
              <li>
                <Link
                  href="/confidentialite"
                  className="hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Confidentialité
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-text-strong font-bold mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-soft">
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Saint-Laurent-Médoc (33) · Intervention dans le Médoc, le
                  Bassin d&rsquo;Arcachon et Bordeaux
                  <br />
                  Du lundi au vendredi, de 8 h 30 à 18 h
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  size={18}
                  className="text-accent shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="tel:+33645659696"
                  {...umamiAttrs("phone-click", { place: "footer" })}
                  className="hover:text-text-strong transition-colors"
                >
                  06 45 65 96 96
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="text-accent shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:contact@forgedigitalesolutions.com"
                  {...umamiAttrs("email-click", { place: "footer" })}
                  className="hover:text-text-strong transition-colors break-all"
                >
                  contact@forgedigitalesolutions.com
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <div id="newsletter" className="scroll-mt-24">
              <h3 className="text-text-strong font-bold mb-4">Newsletter</h3>
              <NewsletterForm variant="footer" />
              <p className="mt-3 text-xs text-faint">
                <Link
                  href="/newsletter/"
                  className="underline hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  Anciens numéros
                </Link>
              </p>
            </div>
            <div>
              <h3 className="text-text-strong font-bold mb-4">Réseaux</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61577431918424"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Page Facebook de Forge Digitale Solutions"
                  className="text-soft hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  <Facebook size={24} aria-hidden="true" />
                </a>
                <a
                  href="https://www.instagram.com/forgedigitalesolutions/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Compte Instagram de Forge Digitale Solutions"
                  className="inline-flex items-center justify-center text-soft hover:opacity-80 focus-visible:outline-1 focus-visible:outline-accent rounded transition-opacity"
                >
                  <Image
                    src="/instagram.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="size-6"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="https://www.linkedin.com/in/anthony-marcelin/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil LinkedIn d'Anthony Marcelin"
                  className="text-soft hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                >
                  <Linkedin size={24} aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/company/forge-digitale-solutions/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Page LinkedIn de Forge Digitale Solutions"
                  className="text-soft hover:text-accent focus-visible:text-accent focus-visible:outline-1 focus-visible:outline-accent rounded transition-colors"
                  title="LinkedIn Entreprise"
                >
                  <Linkedin size={24} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-default pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-faint">
          <p>© {currentYear} Forge Digitale Solutions. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link
              href="/cgv"
              className="hover:text-soft focus-visible:text-soft focus-visible:outline-1 focus-visible:outline-strong rounded transition-colors"
            >
              CGV
            </Link>
            <Link
              href="/mentions-legales"
              className="hover:text-soft focus-visible:text-soft focus-visible:outline-1 focus-visible:outline-strong rounded transition-colors"
            >
              Mentions Légales
            </Link>
            <Link
              href="/confidentialite"
              className="hover:text-soft focus-visible:text-soft focus-visible:outline-1 focus-visible:outline-strong rounded transition-colors"
            >
              Politique de Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
