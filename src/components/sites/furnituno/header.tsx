"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BRAND, CATEGORIES, PRODUCTS } from "@/lib/furnituno-data";
import { useStore } from "./store-provider";
import {
  ArrowRightIcon,
  BagIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "./icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Collections", href: "/collections" },
  { label: "Our Projects", href: "/our-projects" },
  { label: "Blog Page", href: "/blog-page" },
  { label: "Contacts", href: "/contacts" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { bag, wishlist, setBagOpen } = useStore();
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const bagCount = bag.reduce((sum, i) => sum + i.quantity, 0);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (mobileMenuOpen) setMobileMenuOpen(false);
    if (megaOpen) setMegaOpen(false);
    if (searchFocused) setSearchFocused(false);
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchFocused(false);
    router.push(`/collections?q=${encodeURIComponent(q)}`);
  };

  const loungeCats = CATEGORIES.filter((c) => c.group === "Lounge & Living");
  const tableCats = CATEGORIES.filter((c) => c.group === "Tables & Chairs");
  const bedCats = CATEGORIES.filter((c) => c.group === "Bedroom Furniture");

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md">
        <div className="bp-container flex h-[76px] items-center justify-between gap-4">
          {/* Wordmark */}
          <Link
            href="/"
            className="font-display text-[21px] font-medium tracking-[-0.02em] text-[#151311] shrink-0"
          >
            {BRAND.name}
          </Link>

          {/* Desktop Center Nav */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Main navigation"
            onMouseLeave={() => setMegaOpen(false)}
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              if (item.href === "/collections") {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                  >
                    <Link
                      href={item.href}
                      className={`text-[14px] leading-none transition-opacity hover:opacity-65 ${
                        active ? "text-[#151311] font-medium" : "text-[#151311]"
                      }`}
                    >
                      {item.label}
                    </Link>

                    {megaOpen && (
                      <div className="absolute left-1/2 top-full pt-4 -translate-x-1/2 w-[560px] z-50">
                        <div className="rounded-[20px] border border-black/10 bg-white p-6 shadow-[0_24px_64px_rgba(21,19,17,0.12)] grid grid-cols-3 gap-6">
                          <div>
                            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6f6962] mb-2.5">
                              Lounge &amp; Living
                            </p>
                            <ul className="space-y-1.5">
                              {loungeCats.map((c) => (
                                <li key={c.slug}>
                                  <Link
                                    href={c.route}
                                    className="text-[13px] text-[#151311] hover:opacity-65 transition-opacity"
                                  >
                                    {c.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6f6962] mb-2.5">
                              Tables &amp; Chairs
                            </p>
                            <ul className="space-y-1.5">
                              {tableCats.map((c) => (
                                <li key={c.slug}>
                                  <Link
                                    href={c.route}
                                    className="text-[13px] text-[#151311] hover:opacity-65 transition-opacity"
                                  >
                                    {c.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6f6962] mb-2.5">
                              Bedroom &amp; More
                            </p>
                            <ul className="space-y-1.5">
                              {bedCats.map((c) => (
                                <li key={c.slug}>
                                  <Link
                                    href={c.route}
                                    className="text-[13px] text-[#151311] hover:opacity-65 transition-opacity"
                                  >
                                    {c.name}
                                  </Link>
                                </li>
                              ))}
                              <li className="pt-2 border-t border-black/8">
                                <Link
                                  href="/collections"
                                  className="text-[13px] font-medium text-[#151311] inline-flex items-center gap-1 hover:opacity-70"
                                >
                                  All 17 categories
                                  <ArrowRightIcon className="w-3.5 h-3.5" />
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[14px] leading-none transition-opacity hover:opacity-65 ${
                    active ? "text-[#151311] font-medium" : "text-[#151311]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3.5 shrink-0">
            {/* Search Pill (Desktop) */}
            <div ref={searchWrapRef} className="relative hidden md:block">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-2 h-[40px] w-[220px] rounded-full bg-[#f4f2ef] px-4 transition-colors focus-within:bg-[#ece6de]"
              >
                <SearchIcon className="w-4 h-4 text-[#6f6962] shrink-0" />
                <input
                  type="search"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search furniture"
                  aria-label="Search furniture"
                  className="w-full bg-transparent text-[14px] text-[#151311] placeholder:text-[#6f6962] focus:outline-none"
                />
              </form>

              {searchFocused && query.trim().length > 0 && (
                <div className="absolute right-0 top-[48px] w-[340px] rounded-[20px] border border-black/8 bg-white p-3 shadow-[0_24px_64px_rgba(21,19,17,0.14)] z-50">
                  <p className="px-2 pb-2 text-[12px] text-[#6f6962]">
                    {searchResults.length > 0
                      ? `${searchResults.length} matching pieces`
                      : `No pieces matching "${query}"`}
                  </p>
                  <div className="space-y-1">
                    {searchResults.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        onClick={() => setSearchFocused(false)}
                        className="flex items-center justify-between gap-3 rounded-xl p-2 hover:bg-[#f4f2ef] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={p.studioImage}
                            alt={p.name}
                            className="w-11 h-11 rounded-lg object-cover bg-[#f4f2ef] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-[14px] font-medium text-[#151311] truncate">
                              {p.name}
                            </p>
                            <p className="text-[12px] text-[#6f6962]">{p.category}</p>
                          </div>
                        </div>
                        <span className="text-[12px] font-medium text-[#6f6962] shrink-0">
                          Bespoke
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/collections?q=${encodeURIComponent(query.trim())}`}
                    onClick={() => setSearchFocused(false)}
                    className="mt-2 flex items-center justify-between border-t border-black/8 px-2 pt-2.5 pb-1 text-[13px] font-medium text-[#151311] hover:opacity-70"
                  >
                    <span>See all results for &ldquo;{query.trim()}&rdquo;</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative inline-flex items-center justify-center w-8 h-8 text-[#151311] hover:opacity-65 transition-opacity"
            >
              <HeartIcon className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] rounded-full bg-[#151311] text-white text-[10px] font-medium flex items-center justify-center px-1">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Bag Drawer Toggle */}
            <button
              type="button"
              aria-label="Bag"
              onClick={() => setBagOpen(true)}
              className="relative inline-flex items-center justify-center w-8 h-8 text-[#151311] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <BagIcon className="w-[18px] h-[18px]" />
              {bagCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] rounded-full bg-[#151311] text-white text-[10px] font-medium flex items-center justify-center px-1">
                  {bagCount}
                </span>
              )}
            </button>

            {/* Orders / Account */}
            <Link
              href="/orders"
              aria-label="Your inquiries and orders"
              className="hidden sm:inline-flex items-center justify-center w-8 h-8 text-[#151311] hover:opacity-65 transition-opacity"
            >
              <UserIcon className="w-[18px] h-[18px]" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#f4f2ef] text-[#151311] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="w-3.5 h-3.5" />
              ) : (
                <MenuIcon className="w-[18px] h-[18px]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[76px] z-40 bg-white overflow-y-auto px-5 py-6 lg:hidden">
          <form onSubmit={handleSearchSubmit} className="mb-6">
            <div className="flex items-center gap-2 h-11 rounded-full bg-[#f4f2ef] px-4">
              <SearchIcon className="w-4 h-4 text-[#6f6962]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search furniture"
                className="w-full bg-transparent text-[15px] text-[#151311] placeholder:text-[#6f6962] focus:outline-none"
              />
            </div>
          </form>

          <nav className="flex flex-col divide-y divide-black/8">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-4 font-display text-[20px] text-[#151311] flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowRightIcon className="w-4 h-4 text-[#6f6962]" />
              </Link>
            ))}
          </nav>

          <div className="mt-6 pt-6 border-t border-black/10 space-y-2 text-[14px] text-[#6f6962]">
            <p className="text-[#151311] font-medium">{BRAND.fullName}</p>
            <p>
              <a href={BRAND.phoneHref} className="hover:text-[#151311]">
                {BRAND.phone}
              </a>
            </p>
            <p>
              <a href={BRAND.emailHref} className="hover:text-[#151311]">
                {BRAND.email}
              </a>
            </p>
            <p>{BRAND.address}</p>
          </div>
        </div>
      )}
    </>
  );
}
