import { Download, Gift, Sparkles, ArrowUpRight } from "lucide-react";
import { freeProducts } from "@/data/freebies";

function FreeCard({ product }) {
  return (
    <article className={`free-card ${product.limited ? "free-card-cute" : ""}`}>
      <div className="free-number">{product.number}</div>
      <div className="free-card-main">
        <div className="product-topline">
          <span>{product.category}</span>
          <span>{product.limited ? "LIMITED FREE" : "FREE SOURCE"} · {product.size}</span>
        </div>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <a className="free-download" href={product.download} download>
          <Download size={16} /> Download source ZIP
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
        <Gift size={20} />
        <div>
          <b>10 free source-code starters + cute limited mini apps.</b>
          <p>No build step. Download, open, learn, modify, and use. The cute apps intentionally stay small and limited.</p>
        </div>
      </div>

      <div className="free-subhead">
        <div className="eyebrow">STARTER SOURCE PACK</div>
        <h2>10 useful tools to keep.</h2>
      </div>
      <div className="free-grid">
        {starters.map((product) => <FreeCard product={product} key={product.slug} />)}
      </div>

      <div className="cute-free-header">
        <div>
          <div className="eyebrow">CUTE FREE LAB · LIMITED</div>
          <h2>Small apps that make people smile.</h2>
          <p>Useful enough to share. Intentionally limited so the free tier stays light.</p>
        </div>
        <Sparkles size={34} />
      </div>
      <div className="free-grid cute-free-grid">
        {cute.map((product) => <FreeCard product={product} key={product.slug} />)}
      </div>

      <div className="free-upsell">
        <div>
          <span className="eyebrow eyebrow-light">READY FOR MORE?</span>
          <h3>Start free. Upgrade when the problem becomes real.</h3>
          <p>Browse TOKOFILE ready software, mastery links, or ask us to turn a starter into a production product.</p>
        </div>
        <div className="free-upsell-actions">
          <a href="/products" className="button button-light">View products <ArrowUpRight size={18} /></a>
          <a href="/#mastery" className="text-link text-link-light">Explore mastery</a>
        </div>
      </div>
    </section>
  );
}
