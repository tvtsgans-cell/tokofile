import { readFile } from "node:fs/promises";
import { getQrFile } from "@/lib/checkout";

export const dynamic = "force-dynamic";

export async function GET() {
  const qrFile = getQrFile();
  if (!qrFile) return new Response(null, { status: 404 });
  const image = await readFile(qrFile).catch(() => null);
  if (!image) return new Response(null, { status: 404 });
  return new Response(image, { headers: {
    "Content-Type": qrFile.endsWith(".png") ? "image/png" : "image/jpeg",
    "Content-Disposition": "inline; filename=QRIS-TOKOFILE." + qrFile.split(".").pop(), "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  }});
}
