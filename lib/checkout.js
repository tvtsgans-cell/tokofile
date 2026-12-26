import { existsSync } from "node:fs";
import { join } from "node:path";
import { masteryLinks } from "@/data/masteryLinks";
import { products } from "@/data/catalog";

export function getQrFile() {
  const folder = process.env.QRIS_DIR || join(process.cwd(), "merchant");
  return ["jpg", "jpeg", "png"].map(ext => join(folder, "qris." + ext)).find(file => existsSync(file));
}
export const merchant = process.env.QRIS_MERCHANT_NAME?.trim() || "TOKOFILE - SOFTWARE";

const guides = masteryLinks.map(item => ({
  ...item, name: item.title, description: item.desc, price: "Harga di Shopee", action: "Cari di Shopee"
}));

export function checkoutFor(id) {
  const product = [...products, ...guides].find(item => item.id === id && item.url.startsWith("https://shopee.co.id/"));
  if (!product) return null;
  const config = JSON.parse(process.env.TOKOFILE_CHECKOUT || "{}")[id] || {};
  const fixed = /^Rp\d{1,3}(\.\d{3})+$/.test(product.price);
  const price = config.amount ?? (fixed ? Number(product.price.slice(2).replaceAll(".", "")) : null);
  const amount = Number.isSafeInteger(price) && price > 0 ? price : null;
  const link = URL.canParse(config.lynk) ? new URL(config.lynk) : null;
  return {
    product, amount,
    merchantName: amount && getQrFile() ? merchant : null,
    lynk: link?.origin === "https://lynk.id" && link.pathname.length > 1 ? link.href : null
  };
}
