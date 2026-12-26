import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import ProductCard from "@/components/ProductCard";
import { mainProducts } from "@/data/catalog";

export default function SoftwareProducts() {
  return (
    <section id="featured" className="software-showcase section-pad">
      <div className="software-head">
        <h2>Pilihan <em>software</em></h2>
        <Link href="/products" className="text-link">Semua produk <ArrowUpRight size={16} /></Link>
      </div>

      <div className="featured-product-grid">
        {mainProducts.map((product, index) => (
          <FadeIn key={product.id} delay={index * 0.035}>
            <ProductCard product={product} featured />
          </FadeIn>
        ))}
      </div>
      <p className="preview-note">Pratinjau menggunakan data contoh.</p>

    </section>
  );
}
