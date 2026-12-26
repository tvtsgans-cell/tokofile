import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, QrCode, ShoppingBag, ExternalLink } from "lucide-react";
import { checkoutFor } from "@/lib/checkout";
import { mainProducts } from "@/data/catalog";
import { site } from "@/data/site";
import CardPreview from "@/components/CardPreview";
import Qris from "./Qris";
import "./checkout.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage({ params }) {
  const { id } = await params;
  const checkout = checkoutFor(id);
  if (!checkout) notFound();
  const { product, amount, merchantName, lynk } = checkout;
  const subject = encodeURIComponent("Harga dan pembayaran " + product.name);
  return (
    <main className="checkout section-pad">
      <Link href="/products" className="back"><ArrowLeft size={16}/> Katalog produk</Link>
      <div className="checkout-grid">
        <section>
          {mainProducts.includes(product) && <CardPreview product={product}/>}
          <h1>{product.name}</h1>
          <p>{product.description}</p>
        </section>
        <section className="pay-box">
          <h2>Pilih pembayaran</h2>
          <div className="order-price"><span>{amount ? "Harga produk" : "Harga"}</span><strong>{amount ? "Rp" + amount.toLocaleString("id-ID") : product.price}</strong></div>
          {merchantName ? <Qris product={product.name} amount={amount} merchant={merchantName}/> :
            <div className="pay-option unavailable">
              <QrCode/><div><b>QRIS</b><p>{amount ? "Pembayaran QRIS belum tersedia." : "Konfirmasikan harga sebelum membayar via QRIS."}</p></div>
            </div>}
          {lynk && <a className="pay-option" href={lynk} target="_blank" rel="noreferrer"><ExternalLink/>Bayar via Lynk.id <ArrowUpRight/></a>}
          <a className="pay-option" href={product.url} target="_blank" rel="noreferrer"><ShoppingBag/>{product.action === "Cari di Shopee" ? "Cari di Shopee" : "Beli di Shopee"}<ArrowUpRight/></a>
          <a className="help-pay" href={`mailto:${site.contactEmail}?subject=${subject}`}>Tanyakan harga dan cara pembayaran</a>
        </section>
      </div>
    </main>
  );
}
