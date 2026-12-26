"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search, Blocks, PanelsTopLeft, Workflow, CodeXml, BookOpen, BriefcaseBusiness, Music2 } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { mainProducts, products, productCategories, shopMeta } from "@/data/catalog";

const icons = [Blocks, PanelsTopLeft, Workflow, CodeXml, BookOpen, BriefcaseBusiness, Music2];

export default function ProductCatalog() {
  const [active, setActive] = useState("Semua");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      const categoryMatch = active === "Semua" || product.category === active;
      const queryMatch =
        !needle ||
        [
          product.name,
          product.short,
          product.description,
          product.category,
          ...product.tags
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      return categoryMatch && queryMatch;
    });
  }, [active, query]);

  const covers = filtered.filter(item => mainProducts.includes(item));
  const other = filtered.filter(item => !mainProducts.includes(item));

  return (
    <section className="catalog-section section-pad">
      <div className="catalog-toolbar">
        <div className="catalog-categories" role="group" aria-label="Kategori produk">
          {productCategories.map((category, index) => {
            const Icon = icons[index];
            return (
            <button
              key={category} aria-pressed={active === category}
              className={active === category ? "active" : ""}
              onClick={() => setActive(category)}
              type="button"
            >
              <Icon size={17} strokeWidth={1.7} /> {category}
            </button>
          );})}
        </div>

        <label className="catalog-search">
          <Search size={21} />
          <input type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari software, template, atau layanan"
            aria-label="Cari produk"
          />
        </label>
      </div>

      <div className="catalog-status">
        <span role="status">{filtered.length} produk</span>
        {covers.length > 0 && <span>Pratinjau dengan data contoh</span>}
      </div>

      {covers.length > 0 && (
        <div className="catalog-grid">
          {covers.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
      {other.length > 0 && (
        <div className="catalog-list">
          {other.map(product => <ProductCard key={product.id} product={product} compact />)}
        </div>
      )}

      {filtered.length === 0 && (
        <div className="catalog-empty">
          Produk tidak ditemukan. Coba kategori atau kata kunci lain.
        </div>
      )}

      <div className="shopee-banner">
        <div>
          <span className="eyebrow eyebrow-light">TOKOFILE DI SHOPEE</span>
          <h3>Lihat koleksi lengkap di Shopee.</h3>
          <p>
            Kunjungi toko kami untuk melihat harga dan ketersediaan produk terbaru.
          </p>
        </div>
        <a
          href={shopMeta.storeUrl}
          target="_blank"
          rel="noreferrer"
          className="button button-light"
        >
          Buka toko di Shopee <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
