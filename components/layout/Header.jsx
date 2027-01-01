"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaFacebookF, FaInstagram, FaYoutube, FaBell } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiSearch, FiMenu, FiX, FiUser, FiMapPin, FiHome } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import {
  SITE_NAME,
  LOGO_PATH,
  SOCIAL_LINKS,
  STATE_PAGES,
  COMPANY_LINKS,
  categoryLabel,
  categoryPath,
  statePath,
} from "../../config/site";
import { safeDecode } from "../../lib/format";

const SOCIAL_ICONS = { Facebook: FaFacebookF, Instagram: FaInstagram, YouTube: FaYoutube, X: FaXTwitter };

function SearchForm({ className = "", autoFocus = false }) {
  return (
    <form action="/search" method="get" role="search" className={`flex ${className}`}>
      <label htmlFor={autoFocus ? "site-search-mobile" : "site-search"} className="sr-only">
        खबरें खोजें
      </label>
      <input
        id={autoFocus ? "site-search-mobile" : "site-search"}
        type="search"
        name="q"
        required
        autoFocus={autoFocus}
        placeholder="खबरें खोजें…"
        className="min-w-0 flex-1 rounded-l-full border border-r-0 border-gray-300 bg-gray-50 px-4 py-2 text-sm text-ink outline-none placeholder:text-gray-400 focus:border-brand-600 focus:bg-white"
      />
      <button
        type="submit"
        aria-label="खोजें"
        className="rounded-r-full bg-brand-600 px-4 text-white transition-colors hover:bg-brand-700"
      >
        <FiSearch aria-hidden="true" className="text-lg" />
      </button>
    </form>
  );
}

export default function Header({ categories = [], today = "" }) {
  const pathname = usePathname() || "/";
  const { user, logout, openModal, city } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Close the panels whenever the reader navigates.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const segments = pathname.split("/");
  const activeCategory = segments[2] === "category" ? safeDecode(segments[3]) : "";
  const activeState = segments[2] === "state" ? safeDecode(segments[3]) : "";

  const navLinkClass = (active) =>
    `block whitespace-nowrap px-3 py-3 text-[0.9375rem] font-bold transition-colors ${
      active ? "bg-brand-800 text-white" : "text-white/95 hover:bg-brand-700"
    }`;

  return (
    <>
      {/* ── Utility strip ── */}
      <div className="bg-ink text-xs text-white/80">
        <div className="site-container flex h-8 items-center justify-between gap-3">
          <p className="flex min-w-0 items-center gap-2 truncate">
            <time>{today}</time>
            {city && (
              <span className="hidden items-center gap-1 sm:flex">
                <FiMapPin aria-hidden="true" /> {city}
              </span>
            )}
          </p>
          <ul className="flex shrink-0 items-center gap-3">
            {SOCIAL_LINKS.map(({ name, href }) => {
              const Icon = SOCIAL_ICONS[name];
              return (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE_NAME} ${name}`}
                    className="block p-1 transition-colors hover:text-white"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* ── Masthead ── */}
      <header className="border-b border-gray-200 bg-white">
        <div className="site-container flex h-16 items-center justify-between gap-3">
          <Link href="/" aria-label={`${SITE_NAME} होम`} className="relative block h-14 w-[76px] shrink-0 overflow-hidden">
            <Image
              src={LOGO_PATH}
              alt={SITE_NAME}
              width={136}
              height={136}
              priority
              className="absolute left-1/2 top-1/2 h-[136px] w-[136px] max-w-none -translate-x-1/2 -translate-y-[52%]"
            />
          </Link>

          <SearchForm className="hidden w-full max-w-md md:flex" />

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((open) => !open)}
              aria-label="खोज खोलें"
              aria-expanded={searchOpen}
              className="rounded-full p-2 text-xl text-ink hover:bg-gray-100 md:hidden"
            >
              {searchOpen ? <FiX aria-hidden="true" /> : <FiSearch aria-hidden="true" />}
            </button>

            <button type="button" onClick={() => openModal("subscribe")} className="btn-brand px-3 py-1.5 sm:px-4 sm:py-2">
              <FaBell aria-hidden="true" className="text-xs" />
              <span>सब्सक्राइब</span>
            </button>

            {user ? (
              <button
                type="button"
                onClick={logout}
                className="hidden rounded-full border border-gray-300 px-4 py-2 text-sm font-bold text-ink hover:border-brand-600 hover:text-brand-600 sm:block"
              >
                लॉगआउट
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openModal("login")}
                className="hidden items-center gap-1.5 rounded-full border border-gray-300 px-4 py-2 text-sm font-bold text-ink hover:border-brand-600 hover:text-brand-600 sm:flex"
              >
                <FiUser aria-hidden="true" /> लॉगिन
              </button>
            )}
          </div>
        </div>

        {searchOpen && (
          <div className="site-container pb-3 md:hidden">
            <SearchForm autoFocus />
          </div>
        )}
      </header>

      {/* ── Section navigation (sticks to the top while scrolling) ── */}
      <nav aria-label="मुख्य नेविगेशन" className="sticky top-0 z-40 bg-brand-600 shadow-md">
        <div className="site-container relative flex items-stretch !px-0 sm:!px-4">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "मेन्यू बंद करें" : "सभी सेक्शन देखें"}
            aria-expanded={menuOpen}
            aria-controls="all-sections"
            className="flex shrink-0 items-center gap-1.5 bg-brand-800 px-3 text-sm font-bold text-white hover:bg-brand-700"
          >
            {menuOpen ? <FiX aria-hidden="true" className="text-xl" /> : <FiMenu aria-hidden="true" className="text-xl" />}
            <span className="hidden sm:inline">सभी</span>
          </button>

          <ul className="no-scrollbar flex min-w-0 flex-1 items-stretch overflow-x-auto">
            <li>
              <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={navLinkClass(pathname === "/")}>
                <span className="flex items-center gap-1.5">
                  <FiHome aria-hidden="true" /> होम
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/topnews"
                aria-current={pathname === "/topnews" ? "page" : undefined}
                className={navLinkClass(pathname === "/topnews")}
              >
                टॉप न्यूज़
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={categoryPath(category)}
                  aria-current={activeCategory === category ? "page" : undefined}
                  className={navLinkClass(activeCategory === category)}
                >
                  {categoryLabel(category)}
                </Link>
              </li>
            ))}
          </ul>

          {/* ── All-sections panel ── */}
          {menuOpen && (
            <div
              id="all-sections"
              className="absolute inset-x-0 top-full max-h-[75vh] overflow-y-auto rounded-b-lg border-t border-gray-200 bg-white p-4 shadow-xl sm:inset-x-4"
            >
              <div className="grid gap-6 md:grid-cols-[2fr_1fr_1fr]">
                <div>
                  <p className="kicker mb-3">सेक्शन</p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
                    {categories.map((category) => (
                      <li key={category}>
                        <Link
                          href={categoryPath(category)}
                          className={`block rounded px-2 py-1.5 font-semibold hover:bg-brand-50 hover:text-brand-600 ${
                            activeCategory === category ? "text-brand-600" : "text-ink"
                          }`}
                        >
                          {categoryLabel(category)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="kicker mb-3">राज्य</p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1 lg:grid-cols-2">
                    {STATE_PAGES.map((state) => (
                      <li key={state}>
                        <Link
                          href={statePath(state)}
                          className={`block rounded px-2 py-1.5 font-semibold hover:bg-brand-50 hover:text-brand-600 ${
                            activeState === state ? "text-brand-600" : "text-ink"
                          }`}
                        >
                          {state}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="kicker mb-3">{SITE_NAME}</p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1">
                    {COMPANY_LINKS.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="block rounded px-2 py-1.5 font-semibold text-ink hover:bg-brand-50 hover:text-brand-600">
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 sm:hidden">
                    {user ? (
                      <button type="button" onClick={logout} className="w-full rounded-full border border-gray-300 px-4 py-2 text-sm font-bold text-ink">
                        लॉगआउट
                      </button>
                    ) : (
                      <button type="button" onClick={() => openModal("login")} className="btn-brand w-full">
                        <FiUser aria-hidden="true" /> लॉगिन / साइन अप
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* ── Seasonal banner (remove once the New Year greeting is over) ── */}
      <div className="bg-[#0a0f1f]">
        <Image
          src="/happy-new-year-2027.jpg"
          alt={`${SITE_NAME} की ओर से नव वर्ष 2027 की शुभकामनाएं`}
          width={1280}
          height={200}
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="mx-auto h-auto w-full max-w-[1280px]"
        />
      </div>
    </>
  );
}
