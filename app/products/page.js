import Luckiescat from "@/components/Luckiescat";
import ProductCatalog from "@/components/ProductCatalog";

export const metadata = {
  title: "Produk",
  description:
    "Software, otomatisasi, source code, template, dan layanan digital dari TOKOFILE."
};

export default function ProductsPage() {
  return (
    <main className="products-page">
      <div className="catalog-mast section-pad">
        <h1>Katalog <em>produk</em></h1>
        <Luckiescat />
      </div>
      <ProductCatalog />
    </main>
  );
}
