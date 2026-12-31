import Link from "next/link";
import { FaFacebookF, FaInstagram, FaYoutube, FaRss } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Subscribe from "../Subscribe";
import {
  SITE_NAME,
  SITE_DESCRIPTION,
  CONTACT_EMAIL,
  SOCIAL_LINKS,
  STATE_PAGES,
  COMPANY_LINKS,
  categoryLabel,
  categoryPath,
  statePath,
  newsPath,
} from "../../config/site";

const SOCIAL_ICONS = { Facebook: FaFacebookF, Instagram: FaInstagram, YouTube: FaYoutube, X: FaXTwitter };

function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="relative mb-4 pl-3 text-base font-extrabold text-white">
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 rounded-full bg-brand-600" />
        {title}
      </h2>
      {children}
    </div>
  );
}

const linkClass = "text-sm text-white/70 transition-colors hover:text-white";

export default function Footer({ categories = [], latest = [] }) {
  return (
    <footer className="mt-10 bg-ink text-white">
      <div className="site-container grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <p className="text-2xl font-extrabold">
            Top <span className="text-brand-500">Briefing</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{SITE_DESCRIPTION}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-3 inline-block text-sm font-bold text-white underline underline-offset-2">
            {CONTACT_EMAIL}
          </a>
          <Subscribe />
        </div>

        <FooterColumn title="सेक्शन">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {categories.map((category) => (
              <li key={category}>
                <Link href={categoryPath(category)} className={linkClass}>
                  {categoryLabel(category)}
                </Link>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title="राज्य">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {STATE_PAGES.map((state) => (
              <li key={state}>
                <Link href={statePath(state)} className={linkClass}>
                  {state}
                </Link>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title="ताज़ा खबरें">
          <ul className="flex flex-col gap-3">
            {latest.slice(0, 4).map((item) => (
              <li key={item.slug}>
                <Link href={newsPath(item.slug)} className={`${linkClass} line-clamp-2 leading-snug`}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </FooterColumn>
      </div>

      <div className="border-t border-white/10">
        <div className="site-container flex flex-col items-center justify-between gap-4 py-5 md:flex-row">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="flex items-center gap-2">
            {SOCIAL_LINKS.map(({ name, href }) => {
              const Icon = SOCIAL_ICONS[name];
              return (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE_NAME} ${name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-600"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="/rss.xml"
                aria-label="RSS फ़ीड"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-600"
              >
                <FaRss aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <p className="site-container pb-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
