import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/newsreader/standard-italic.css";
import "./globals.css";
import "./studio.css";
import "./featured.css";
import "./hero.css";
import "./gallery.css";
import "./luckiescat.css";
import SiteShell from "@/components/SiteShell";

export const metadata = {
  title: {
    default: "TOKOFILE — Software untuk bisnis Anda",
    template: "%s — TOKOFILE"
  },
  description:
    "TOKOFILE mengembangkan website, custom software, SaaS, aplikasi mobile, dan sistem otomatisasi untuk bisnis."
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
