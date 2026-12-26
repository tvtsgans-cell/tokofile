"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/site";

const nav = [
  ["Produk", "/products"],
  ["Mastery", "/#mastery"],
  ["Gratis", "/free"],
  ["Portofolio", "/work"],
  ["Layanan", "/services"],
  ["Tentang", "/about"],
  ["Kontak", "/contact"]
];

export default function SiteShell({ children }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className={pathname === "/" ? "site-header home-nav" : "site-header"}>
        <div className="nav-wrap">
          <Link href="/" className="brand" aria-label="Beranda TOKOFILE">
            <span className="brand-mark"></span>
            <span>{site.name}</span>
          </Link>

          <nav className="desktop-nav" aria-label="Navigasi utama">
            {nav.slice(0, 6).map(([label, href]) => (
              <Link
                href={href}
                key={href}
                className={pathname === href ? "active" : ""}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <Link href="/contact" className="button button-small desktop-cta">
              Hubungi kami <ArrowUpRight size={16} />
            </Link>
            <button
              className="menu-button"
              onClick={() => setOpen(true)}
              aria-label="Buka menu"
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu-overlay"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="menu-top">
              <div className="brand brand-light">
                <span className="brand-mark brand-mark-light"></span>
                <span>{site.name}</span>
              </div>
              <button
                className="menu-button menu-button-light"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
              >
                <X size={24} />
              </button>
            </div>

            <div className="menu-grid">
              <div className="menu-kicker">Navigasi</div>
              <div className="menu-links">
                {nav.map(([label, href], index) => (
                  <Link href={href} key={href} onClick={() => setOpen(false)}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {label}
                    <ArrowUpRight />
                  </Link>
                ))}
              </div>
            </div>

            <div className="menu-footer">
              <span>Jakarta / Yogyakarta</span>
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {children}

      <footer className="footer">
        <div className="footer-main">
          <div>
            <div className="eyebrow eyebrow-light">PROYEK CUSTOM</div>
            <h2>Ceritakan kebutuhan<br /><em>tim Anda.</em></h2>
          </div>
          <Link href="/contact" className="footer-round-link" aria-label="Hubungi kami">
            <ArrowUpRight size={32} />
          </Link>
        </div>

        <div className="footer-bottom">
          <div className="brand brand-light">
            <span className="brand-mark brand-mark-light"></span>
            <span>{site.name}</span>
          </div>
          <div className="footer-links">
            <Link href="/products">Produk</Link>
            <Link href="/free">Gratis</Link>
            <Link href="/work">Portofolio</Link>
            <Link href="/services">Layanan</Link>
            <Link href="/about">Tentang</Link>
            <Link href="/contact">Kontak</Link>
          </div>
          <div>© 2026 TOKOFILE</div>
        </div>
      </footer>
    </>
  );
}
