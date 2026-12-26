"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Download, QrCode } from "lucide-react";
import { site } from "@/data/site";

export default function Qris({ product, amount, merchant }) {
  const [copied, setCopied] = useState("");
  const [broken, setBroken] = useState(false);
  const total = "Rp" + amount.toLocaleString("id-ID");
  const subject = encodeURIComponent("Bukti pembayaran QRIS · " + product);
  const body = encodeURIComponent([
    "Halo TOKOFILE, mohon periksa pembayaran QRIS saya.",
    "Produk: " + product, "Nominal: " + total, "Merchant: " + merchant,
    "Waktu pembayaran: ", "Email penerima produk: ", "", "Bukti transaksi terlampir."
  ].join("\n"));

  async function copy() {
    try {
      await navigator.clipboard.writeText(String(amount));
      setCopied("Tersalin");
    } catch {
      setCopied("Salin manual: " + amount);
    }
  }

  return (
    <details className="qris">
      <summary><QrCode/> Bayar dengan QRIS</summary>
      {broken ? <p role="alert">Gambar QRIS gagal dimuat. Hubungi TOKOFILE sebelum membayar.</p> :
        <div className="qr-body">
          <div className="qr-total"><strong>{total}</strong><button onClick={copy} type="button"><Copy size={15}/>{copied || "Salin nominal"}</button></div>
          <img src="/api/qris" alt={"QRIS merchant " + merchant} onError={() => setBroken(true)}/>
          <a download href="/api/qris"><Download size={16}/> Unduh QRIS</a>
          <ol>
            <li>Pindai QRIS atau pilih gambar yang diunduh dari galeri di aplikasi pembayaran Anda.</li>
            <li>Pastikan nama penerima <b>{merchant}</b>. Masukkan <b>{total}</b>. Batalkan jika penerima berbeda.</li>
            <li>Lampirkan bukti transaksi pada email dan isi alamat email penerima produk. TOKOFILE akan memeriksa pembayaran secara manual.</li>
          </ol>
          <a className="button" href={`mailto:${site.contactEmail}?subject=${subject}&body=${body}`}>Buka email konfirmasi <ArrowUpRight size={16}/></a>
          <p>{site.contactEmail}</p>
        </div>}
    </details>
  );
}
