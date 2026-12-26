import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function FreeStarterBanner() {
  return (
    <section className="free-starter-wrap section-pad">
      <div className="starter-strip">
        <div>
          <h2>10 paket source code dan 6 aplikasi mini</h2>
        </div>
        <Link href="/free" className="button">Unduh gratis <ArrowUpRight size={18}/></Link>
      </div>
    </section>
  );
}
