import PageIntro from "@/components/PageIntro";
import ProductCatalog from "@/components/ProductCatalog";
import { catalogStats, shopMeta } from "@/data/catalog";

export const metadata = {
  title: "Products",
  description:
    "TOKOFILE software products, automation tools, source-code libraries, templates, and digital services."
};

export default function ProductsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="TOKOFILE PRODUCTS"
        title="Ready software first. Everything else, organized."
        description={`Browse ${catalogStats.listedHere} verified / known TOKOFILE products in this website catalog, led by ${catalogStats.softwareHere} software and automation products. The live Shopee storefront reports ${shopMeta.reportedProductCount} total listings.`}
      />
      <ProductCatalog />
    </main>
  );
}
