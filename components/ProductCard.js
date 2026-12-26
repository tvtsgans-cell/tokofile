import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CardPreview from "./CardPreview";

export default function ProductCard({ product, featured = false, compact = false }) {
  const Heading = featured ? "h3" : "h2";
  const external = product.url.startsWith("http");
  return (
    <article data-item={product.id} className={featured ? "featured-product-card" : "catalog-card"}>
      {!compact && <CardPreview product={product} />}
      <div className="product-details">
        <div className="product-kind">{featured ? product.short : product.category}</div>
        <Heading>{product.name}</Heading>
        <p>{product.description}</p>
        <div className="product-purchase">
          {product.price.startsWith("Harga") || product.price === "Hubungi kami" ? null : <strong>{product.price}</strong>}
          <Link
            className="product-link"
            href={external ? `/checkout/${product.id}` : product.url}
            aria-label={(external ? "Pilihan pembayaran" : product.action) + " · " + product.name}
          >
            {external ? "Cara beli" : product.action} <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
