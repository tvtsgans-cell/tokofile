import "./globals.css";
import SiteShell from "@/components/SiteShell";

export const metadata = {
  title: {
    default: "TOKOFILE — Software that moves businesses forward",
    template: "%s — TOKOFILE"
  },
  description:
    "TOKOFILE builds premium websites, custom software, SaaS products, mobile experiences, and automation systems."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
