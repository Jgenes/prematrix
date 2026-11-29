"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import ThemeToggler from "./ThemeToggler";
import menuData from "./menuData";

const Header = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const navbarToggleHandler = () => setNavbarOpen(!navbarOpen);

  const [sticky, setSticky] = useState(false);
  const handleStickyNavbar = () => {
    setSticky(window.scrollY >= 24);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleStickyNavbar, { passive: true });
    return () => window.removeEventListener("scroll", handleStickyNavbar);
  }, []);

  const [openIndex, setOpenIndex] = useState(-1);
  const handleSubmenu = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const usePathName = usePathname();

  const linkClass = (path?: string) =>
    `inline-flex items-center px-1 text-[11.5px] font-bold uppercase tracking-[0.14em] transition-colors duration-200 ${
      path && usePathName === path
        ? "text-primary dark:text-accent-light"
        : "text-charcoal hover:text-primary dark:text-white/75 dark:hover:text-white"
    }`;

  return (
    <header
      className={`font-sans antialiased fixed top-0 left-0 z-40 w-full transition-shadow duration-300 ${
        sticky
          ? "bg-white/95 shadow-[0_1px_0_0_rgba(201,205,210,0.6),0_8px_24px_-12px_rgba(18,23,35,0.18)] backdrop-blur-md dark:bg-gray-dark/95 dark:shadow-[0_1px_0_0_rgba(255,255,255,0.08)]"
          : "bg-white dark:bg-gray-dark"
      } border-b border-silver/50 dark:border-white/10`}
    >
      <div className="container">
        <div className="relative flex items-center justify-between py-3.5 lg:py-4">
          {/* Logo lockup */}
          <Link href="/" className="shrink-0" aria-label="PrimeMatrix Tanzania — Home">
            <Logo height={44} variant="dark" className="dark:hidden" />
            <span className="hidden dark:block">
              <Logo height={44} variant="light" />
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:block" aria-label="Main">
            <ul className="flex items-center gap-7 xl:gap-9">
              {menuData.map((menuItem, index) => (
                <li key={index} className="group relative">
                  {menuItem.path ? (
                    <Link href={menuItem.path} className={`${linkClass(menuItem.path)} py-6`}>
                      {menuItem.title}
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => handleSubmenu(index)}
                        aria-expanded={openIndex === index}
                        className={`${linkClass()} group flex cursor-pointer items-center gap-1 py-6`}
                      >
                        {menuItem.title}
                        <svg
                          className={`mt-px h-2.5 w-2.5 transition-transform duration-200 ${
                            openIndex === index ? "rotate-180" : ""
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>
                      <div
                        className={`absolute left-0 top-full z-50 min-w-[260px] rounded-md border border-silver/60 bg-white p-2 shadow-[0_16px_40px_-16px_rgba(18,23,35,0.25)] transition-all duration-200 dark:border-white/10 dark:bg-gray-dark ${
                          openIndex === index
                            ? "visible translate-y-0 opacity-100"
                            : "invisible -translate-y-1 opacity-0"
                        }`}
                      >
                        {menuItem.submenu?.map((submenuItem, subIndex) => (
                          <Link
                            href={submenuItem.path || "#"}
                            key={subIndex}
                            onClick={() => setOpenIndex(-1)}
                            className="block rounded px-3.5 py-2.5 text-[12px] font-semibold tracking-wide text-charcoal transition-colors hover:bg-mist hover:text-primary dark:text-white/75 dark:hover:bg-white/5 dark:hover:text-white"
                          >
                            {submenuItem.title}
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/contact"
              className="hidden rounded-sm bg-primary px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm transition-all duration-200 hover:bg-primary-dark hover:shadow-md sm:inline-flex"
            >
              Request Consultation
            </Link>
            <ThemeToggler />

            {/* Mobile toggle */}
            <button
              onClick={navbarToggleHandler}
              id="navbarToggler"
              aria-label="Toggle navigation menu"
              aria-expanded={navbarOpen}
              className="ring-primary flex h-10 w-10 items-center justify-center rounded-lg ring-2 ring-offset-2 lg:hidden dark:ring-offset-gray-dark"
            >
              <span
                className={`relative block h-0.5 w-6 bg-charcoal transition-all duration-300 dark:bg-white ${
                  navbarOpen ? "top-[4px] rotate-45" : ""
                }`}
              />
              <span
                className={`relative mt-1.5 block h-0.5 w-6 bg-charcoal transition-all duration-300 dark:bg-white ${
                  navbarOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`relative mt-1.5 block h-0.5 w-6 bg-charcoal transition-all duration-300 dark:bg-white ${
                  navbarOpen ? "-top-[6px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>

          {/* Mobile menu panel */}
          <nav
            aria-label="Mobile"
            className={`absolute left-0 right-0 top-full z-50 rounded-b-md border-b border-silver/60 bg-white px-5 pb-6 pt-2 shadow-[0_24px_48px_-24px_rgba(18,23,35,0.35)] transition-all duration-300 lg:hidden dark:border-white/10 dark:bg-gray-dark ${
              navbarOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0"
            }`}
          >
            <ul className="divide-y divide-silver/40 dark:divide-white/10">
              {menuData.map((menuItem, index) => (
                <li key={index} className="py-1">
                  {menuItem.path ? (
                    <Link
                      href={menuItem.path}
                      onClick={() => setNavbarOpen(false)}
                      className={`block py-3 text-[12px] font-bold uppercase tracking-[0.14em] ${
                        usePathName === menuItem.path
                          ? "text-primary dark:text-accent-light"
                          : "text-charcoal dark:text-white/80"
                      }`}
                    >
                      {menuItem.title}
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => handleSubmenu(index)}
                        className="flex w-full items-center justify-between py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-charcoal dark:text-white/80"
                      >
                        {menuItem.title}
                        <svg
                          className={`h-3 w-3 transition-transform ${
                            openIndex === index ? "rotate-180" : ""
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>
                      {openIndex === index && (
                        <ul className="mb-2 space-y-1 border-l-2 border-primary/40 pl-4">
                          {menuItem.submenu?.map((submenuItem, subIndex) => (
                            <li key={subIndex}>
                              <Link
                                href={submenuItem.path || "#"}
                                onClick={() => setNavbarOpen(false)}
                                className="block py-2 text-[12.5px] font-medium text-body-color transition-colors hover:text-primary dark:text-gray-300"
                              >
                                {submenuItem.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              onClick={() => setNavbarOpen(false)}
              className="mt-4 block rounded-sm bg-primary px-5 py-3.5 text-center text-[12px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary-dark"
            >
              Request Consultation
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
