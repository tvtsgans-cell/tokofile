import { Download } from "lucide-react";
import { freeProducts } from "@/data/freebies";

function FreeCard({ product }) {
  return (
    <article className={`free-card ${product.limited ? "free-card-cute" : ""}`}>
      <div className="free-number">{product.number}</div>
      <div className="free-card-main">
        <div className="product-topline">
          <span>{product.category}</span>
          <span>{product.limited ? "GRATIS TERBATAS" : "SOURCE CODE GRATIS"} · {product.size}</span>
        </div>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <a className="free-download" href={product.download} download>
          <Download size={16} /> Unduh source code (ZIP)
        </a>
      </div>
    </article>
  );
}

export default function FreeProducts() {
  const starters = freeProducts.filter((p) => !p.limited);
  const cute = freeProducts.filter((p) => p.limited);

  return (
    <section className="free-products section-pad">
      <div className="free-note">
        <div>
          <b>10 paket source code dan 6 aplikasi mini gratis.</b>
          <p>Unduh ZIP, ekstrak isinya, lalu buka di browser tanpa proses build. Anda juga bisa mempelajari dan mengubah kodenya.</p>
        </div>
      </div>

      <div className="free-subhead">
        <div className="eyebrow">PAKET SOURCE CODE</div>
        <h2>10 alat bantu sehari-hari</h2>
      </div>
      <div className="free-grid">
        {starters.map((product) => <FreeCard product={product} key={product.slug} />)}
      </div>

      <div className="cute-free-header">
        <div>
          <div className="eyebrow">APLIKASI MINI · EDISI TERBATAS</div>
          <h2>6 aplikasi mini</h2>
        </div>
      </div>
      <div className="free-grid cute-free-grid">
        {cute.map((product) => <FreeCard product={product} key={product.slug} />)}
      </div>

    </section>
  );
}
