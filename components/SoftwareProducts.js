import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import ProductMark from "@/components/ProductMark";
import { featuredSoftware, softwareProducts, shopMeta } from "@/data/catalog";

export default function SoftwareProducts() {
  return (
    <section className="software-showcase section-pad">
      <div className="software-head">
        <div>
          <div className="eyebrow">READY SOFTWARE PRODUCTS</div>
          <h2>Start with software.<br />Not another template.</h2>
        </div>
        <div className="software-head-copy">
          <p>
            TOKOFILE builds and sells ready-to-use software for real operational
            problems — education, retail, health, property, agriculture,
            finance, creator workflows, and more.
          </p>
          <div className="software-meta-line">
            <span>{softwareProducts.length} software / automation products shown</span>
            <span>{shopMeta.rating} Shopee rating</span>
          </div>
        </div>
      </div>

      <div className="featured-product-grid">
        {featuredSoftware.slice(0, 8).map((product, index) => {
          const external = product.url.startsWith("http");
          return (
            <FadeIn key={product.id} delay={index * 0.035}>
              <article className="featured-product-card">
                <ProductMark product={product} large />
                <div className="featured-product-body">
                  <div className="product-topline">
                    <span>{product.badge}</span>
                    <span>{product.price}</span>
                  </div>
                  <h3>{product.name}</h3>
                  <p className="product-short">{product.short}</p>
                  <p className="product-description">{product.description}</p>
                  <div className="tag-row">
                    {product.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <Link
                    className="product-link"
                    href={product.url}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                  >
                    {product.action} <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            </FadeIn>
          );
        })}
      </div>

      <div className="catalog-bridge">
        <div>
          <span className="eyebrow">MORE PRODUCTS</span>
          <h3>Software first. Full TOKOFILE catalog one click away.</h3>
        </div>
        <Link href="/products" className="button button-dark">
          Explore all products <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
