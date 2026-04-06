"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";

import logoImg from "@/assets/images/logo.svg";
import moonIcon from "@/assets/images/icon-moon.svg";
import sunIcon from "@/assets/images/icon-sun.svg";

const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar () {
  const navRef = useRef<HTMLElement>(null);
  const [ isDark, setIsDark ] = useState(true);
  const [ mobileOpen, setMobileOpen ] = useState(false);

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      );
    }
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      ref={ navRef }
      className="sticky top-0 z-50 w-full backdrop-blur-[20px] bg-black/20"
      style={ {
        opacity: 0,
        borderBottom: "1px solid transparent",
        borderImage: "linear-gradient(to right, transparent, #2466f2, transparent) 1",
      } }
    >
      <div
        className="container flex items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5 md:px-10 md:py-6"
      >
        {/* Logo */ }
        <div className="min-w-0 shrink-0">
          <Image
            src={ logoImg }
            alt="Logo"
            width={ 120 }
            height={ 32 }
            className="h-7 w-auto sm:h-8"
            priority
          />
        </div>

        {/* Nav Links — tablet+ */ }
        <ul className="hidden items-center gap-6 lg:gap-8 md:flex">
          { navLinks.map((link) => (
            <li key={ link.href }>
              <a
                href={ link.href }
                onClick={ (e) => handleNavClick(e, link.href) }
                className="transition-colors hover:text-white"
                style={ {
                  fontSize: 15,
                  fontWeight: 400,
                  lineHeight: 1.35,
                  color: "#d0d5d9",
                } }
              >
                { link.label }
              </a>
            </li>
          )) }
        </ul>

        {/* Actions */ }
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Theme Toggle */ }
          <div
            className="relative flex shrink-0 cursor-pointer items-center rounded-[99px] p-1"
            style={ { backgroundColor: "#171b21" } }
            onClick={ () => setIsDark((prev) => !prev) }
            role="button"
            tabIndex={ 0 }
            onKeyDown={ (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsDark((prev) => !prev);
              }
            } }
            aria-label="Toggle theme"
          >
            <div
              className="absolute top-1 rounded-[99px] transition-all duration-300"
              style={ {
                width: 32,
                height: 32,
                backgroundColor: "#282d33",
                left: isDark ? 4 : "calc(100% - 36px)",
              } }
            />
            <div className="relative z-10 flex items-center justify-center" style={ { width: 32, height: 32 } }>
              <Image src={ moonIcon } alt="Dark mode" width={ 18 } height={ 18 } />
            </div>
            <div className="relative z-10 flex items-center justify-center" style={ { width: 32, height: 32 } }>
              <Image src={ sunIcon } alt="Light mode" width={ 18 } height={ 18 } />
            </div>
          </div>

          {/* Enroll — tablet+ */ }
          <a
            href="#pricing"
            onClick={ (e) => handleNavClick(e, "#pricing") }
            className="hidden rounded-[12px] px-4 py-2.5 text-[15px] font-medium text-white transition-opacity hover:opacity-90 sm:px-5 sm:py-3 sm:text-[17px] md:inline-flex"
            style={ { backgroundColor: "#2466f2" } }
          >
            Enroll now
          </a>

          {/* Mobile menu toggle */ }
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#282d33] bg-[#171b21] text-[#d0d5d9] md:hidden"
            aria-expanded={ mobileOpen }
            aria-controls="mobile-nav"
            aria-label={ mobileOpen ? "Close menu" : "Open menu" }
            onClick={ () => setMobileOpen((o) => !o) }
          >
            { mobileOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) }
          </button>
        </div>
      </div>

      {/* Mobile panel */ }
      { mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[#1e2228] bg-black/40 px-4 py-4 backdrop-blur-[20px] md:hidden"
        >
          <ul className="flex flex-col gap-1">
            { navLinks.map((link) => (
              <li key={ link.href }>
                <a
                  href={ link.href }
                  onClick={ (e) => handleNavClick(e, link.href) }
                  className="block rounded-lg px-3 py-3 text-[15px] text-[#d0d5d9] transition-colors hover:bg-[#171b21] hover:text-white"
                >
                  { link.label }
                </a>
              </li>
            )) }
          </ul>
          <a
            href="#pricing"
            onClick={ (e) => handleNavClick(e, "#pricing") }
            className="mt-3 block w-full rounded-[12px] bg-[#2466f2] px-5 py-3 text-center text-[17px] font-medium text-white"
          >
            Enroll now
          </a>
        </div>
      ) }
    </nav>
  );
}
