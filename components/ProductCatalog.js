"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import ProductMark from "@/components/ProductMark";
import { products, productCategories, shopMeta } from "@/data/catalog";

export default function ProductCatalog() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      const categoryMatch = active === "All" || product.category === active;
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

  return (
    <section className="catalog-section section-pad">
      <div className="catalog-toolbar">
        <div className="catalog-categories" role="tablist" aria-label="Product categories">
          {productCategories.map((category) => (
            <button
              key={category}
              className={active === category ? "active" : ""}
              onClick={() => setActive(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>

        <label className="catalog-search">
          <Search size={16} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search TOKOFILE products"
            aria-label="Search products"
          />
        </label>
      </div>

      <div className="catalog-status">
        <span>{filtered.length} products shown</span>
        <span>Public catalog snapshot · {shopMeta.checkedAt}</span>
      </div>

      <div className="catalog-grid">
        {filtered.map((product) => {
          const external = product.url.startsWith("http");
          return (
            <article className="catalog-card" key={product.id}>
              <ProductMark product={product} />
              <div className="catalog-card-content">
                <div className="product-topline">
                  <span>{product.category}</span>
                  <span>{product.price}</span>
                </div>
                <h2>{product.name}</h2>
                <p className="product-short">{product.short}</p>
                <p className="catalog-card-description">{product.description}</p>
                <div className="tag-row">
                  {product.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <Link
                  href={product.url}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="product-link"
                >
                  {product.action} <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="catalog-empty">
          No matching product. Try another category or search term.
        </div>
      )}

      <div className="shopee-banner">
        <div>
          <span className="eyebrow eyebrow-light">FULL SHOPEE STOREFRONT</span>
          <h3>Shopee currently reports {shopMeta.reportedProductCount} products in the TOKOFILE store.</h3>
          <p>
            Some Shopee listing titles are not exposed through public crawling.
            Use the storefront for the live complete marketplace inventory and the
            latest price/availability.
          </p>
        </div>
        <a
          href={shopMeta.storeUrl}
          target="_blank"
          rel="noreferrer"
          className="button button-light"
        >
          Open TOKOFILE Shopee <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
