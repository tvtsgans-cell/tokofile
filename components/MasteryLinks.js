import { ArrowUpRight } from "lucide-react";
import { masteryLinks } from "@/data/masteryLinks";
import "./mastery.css";

const covers = {
  "digital-product-mastery": {
    photo: "product",
    title: <>Digital Product<br /><em>Mastery</em></>
  },
  "generate-cashflow-unlimited": {
    photo: "cashflow",
    title: <>Generate<br /><em>Cashflow</em><br />Unlimited</>
  },
  "mastery-digital-sales": {
    photo: "sales",
    title: <><em>Mastery</em><br />Digital Sales</>
  }
};

export default function MasteryLinks() {
  return (
    <section id="mastery" className="mastery-section section-pad" aria-labelledby="mastery-title">
      <div className="mastery-heading">
        <div>
          <div className="eyebrow">TOKOFILE MASTERY</div>
          <h2 id="mastery-title">Panduan bisnis digital</h2>
        </div>
      </div>
      <div className="mastery-grid">
        {masteryLinks.map(item => {
          const { photo, title } = covers[item.id];
          const heading = <h3 aria-label={item.title}>{title}</h3>;
          return (
            <a key={item.id} className={`mastery-card guide-${photo}`} href={`/checkout/${item.id}`}
              aria-label={`Pilihan pembayaran ${item.title}`}>
              <img src={`/mastery-${photo}.webp`} alt="" width="960" height="1280" loading="lazy" />
              <div className="guide-number">Panduan {item.number}</div>
              {photo !== "product" && heading}
              <div className="guide-panel">
                {photo === "product" && heading}
                <p>{item.desc}</p>
                <div className="guide-action">Lihat panduan <span><ArrowUpRight size={19} /></span></div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
