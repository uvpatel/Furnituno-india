"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND } from "@/lib/furnituno-data";
import { ArrowRightIcon } from "./icons";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-20">
      <div className="bp-hero-shell">
        <div className="rounded-t-[24px] bg-[#2e2824] text-white px-6 py-12 md:px-14 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Brand + Contact + Newsletter */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <Link
                  href="/"
                  className="font-display text-[28px] font-medium tracking-[-0.02em] text-white inline-block"
                >
                  {BRAND.name}
                </Link>
                <p className="text-[14px] leading-[1.6] text-white/70 max-w-[340px]">
                  {BRAND.tagline}. {BRAND.closingHeading}
                </p>

                <div className="space-y-1 text-[14px] text-white/80 pt-1">
                  <p>
                    <a href={BRAND.phoneHref} className="hover:text-white transition-colors">
                      {BRAND.phone}
                    </a>
                  </p>
                  <p>
                    <a href={BRAND.emailHref} className="hover:text-white transition-colors">
                      {BRAND.email}
                    </a>
                  </p>
                  <p className="text-white/65">{BRAND.address}</p>
                </div>

                {/* Social Icons */}
                <div className="flex items-center gap-2.5 pt-2">
                  {BRAND.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.name}
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[11px] font-medium text-white transition-colors"
                    >
                      {s.name === "Instagram" && "IG"}
                      {s.name === "Facebook" && "FB"}
                      {s.name === "Pinterest" && "PI"}
                      {s.name === "YouTube" && "YT"}
                    </a>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="space-y-3 pt-2">
                <p className="text-[14px] font-medium text-white">
                  Stay updated with our latest furniture collections!
                </p>
                <form onSubmit={handleSubscribe} className="flex flex-wrap items-center gap-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    aria-label="Email address"
                    className="h-12 flex-1 min-w-[200px] max-w-[260px] rounded-full bg-white/10 px-5 text-[14px] text-white placeholder:text-white/55 focus:outline-none focus:bg-white/15"
                  />
                  <button
                    type="submit"
                    className="h-12 rounded-full bg-white text-[#151311] px-6 text-[14px] font-medium inline-flex items-center gap-2 hover:bg-[#f4f2ef] transition-colors cursor-pointer"
                  >
                    <span>{subscribed ? "Subscribed" : "Subscribe"}</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>

            {/* Right 3 Columns */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pl-12">
              <div className="space-y-3.5">
                <p className="text-[14px] font-medium text-white">Collections</p>
                <ul className="space-y-2.5 text-[14px] text-white/66">
                  <li>
                    <Link href="/collections" className="hover:text-white transition-colors">
                      Collection
                    </Link>
                  </li>
                  <li>
                    <Link href="/sofa" className="hover:text-white transition-colors">
                      Living
                    </Link>
                  </li>
                  <li>
                    <Link href="/dining" className="hover:text-white transition-colors">
                      Dining
                    </Link>
                  </li>
                  <li>
                    <Link href="/beds" className="hover:text-white transition-colors">
                      Bedroom
                    </Link>
                  </li>
                  <li>
                    <Link href="/armchairs" className="hover:text-white transition-colors">
                      Armchairs
                    </Link>
                  </li>
                  <li>
                    <Link href="/coffee-tables" className="hover:text-white transition-colors">
                      Coffee Tables
                    </Link>
                  </li>
                  <li>
                    <Link href="/consoles" className="hover:text-white transition-colors">
                      Consoles
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3.5">
                <p className="text-[14px] font-medium text-white">Studio</p>
                <ul className="space-y-2.5 text-[14px] text-white/66">
                  <li>
                    <Link href="/about-us" className="hover:text-white transition-colors">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/our-projects" className="hover:text-white transition-colors">
                      Our Projects
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog-page" className="hover:text-white transition-colors">
                      Blog Page
                    </Link>
                  </li>
                  <li>
                    <Link href="/contacts" className="hover:text-white transition-colors">
                      Contacts
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3.5">
                <p className="text-[14px] font-medium text-white">Help</p>
                <ul className="space-y-2.5 text-[14px] text-white/66">
                  <li>
                    <Link href="/faq" className="hover:text-white transition-colors">
                      Frequent questions
                    </Link>
                  </li>
                  <li>
                    <Link href="/shipping-returns" className="hover:text-white transition-colors">
                      Sourcing &amp; Delivery
                    </Link>
                  </li>
                  <li>
                    <Link href="/orders" className="hover:text-white transition-colors">
                      Your inquiries
                    </Link>
                  </li>
                  <li>
                    <Link href="/cart" className="hover:text-white transition-colors">
                      Selection bag
                    </Link>
                  </li>
                  <li>
                    <Link href="/checkout" className="hover:text-white transition-colors">
                      Request quote
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/60">
            <p>{BRAND.copyright}</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
