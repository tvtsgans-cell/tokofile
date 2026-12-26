import { LayoutDashboard, CalendarDays, Users, Files, Settings2, Bell, Search, MoreHorizontal } from "lucide-react";
import "./preview.css";

// Each preview is illustrative. All names, amounts and activity below are sample data.
const screens = {
  "erp-premium": ["TOKOFILE ERP", 211, "line", "Performa bisnis", "Penjualan", "Pembelian", "Inventory", "Pendapatan|Rp84,2 jt", "Pesanan|1.284", "Laba bersih|Rp26,8 jt"],
};

function Analytics({ items, label }) {
  return <>
    <div className="pv-stats">{items.map((item, i) => {
      const [name, value] = item.split("|");
      return <div key={name}>{name}<strong>{value}</strong><small>↗ {["12,4", "3,8", "6,2"][i]}%</small></div>;
    })}</div>
    <div className="pv-charts">
      <div><b>Tren {items[0].split("|")[0].toLowerCase()}</b>
        <div className="pv-chart">
          <svg viewBox="0 0 300 100" preserveAspectRatio="none">
            <path d="M0 87 Q20 90 37 64 T78 68 T125 48 T170 45 T220 31 T265 28 L300 4 V100 H0Z" fill="currentColor" opacity=".12"/>
            <path d="M0 87 Q20 90 37 64 T78 68 T125 48 T170 45 T220 31 T265 28 L300 4" stroke="currentColor" strokeWidth="4" fill="none"/>
          </svg>
        </div>
        <small>Jan　　　 Feb　　　 Mar　　　 Apr</small>
      </div>
      <div><b>Target {label.toLowerCase()}</b><div className="pv-ring"><b>78%</b></div></div>
    </div>
  </>;
}

export default function ProductPreview({ product }) {
  const screen = screens[product.id];
  const [name, hue, kind, title, ...rest] = screen;
  const icons = [LayoutDashboard,CalendarDays,Users,Files,Settings2];
  return <div data-product={product.id} className={"preview preview-"+kind} style={{"--hue":hue}} role="img" aria-label={"Ilustrasi "+title+" untuk "+product.name}>
    <div className="pv-window" aria-hidden="true">
      <div className="pv-nav">
        <strong><i/>{name}</strong>
        {["Dashboard", ...rest.slice(0,3), "Pengaturan"].map((text,i)=>{
          const Symbol = icons[i];
          return <span key={text}><Symbol/>{text}</span>;
        })}
      </div>
      <div className="pv-main">
        <div className="pv-bar"><Search/> Cari… <Bell/><b>RA</b></div>
        <div className="pv-title">{title}<MoreHorizontal/></div>
        <Analytics items={rest.slice(3)} label={rest[0]}/>
      </div>
    </div>
  </div>;
}
