export default function ProductMark({ product, large = false }) {
  const letters = product.name
    .replace("TOKOFILE", "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "TF";

  const tone =
    product.category === "Software"
      ? "mark-blue"
      : product.category === "AI & Automation"
        ? "mark-violet"
        : product.category === "Source Code"
          ? "mark-green"
          : product.category === "Music"
            ? "mark-orange"
            : product.category === "Services"
              ? "mark-black"
              : "mark-sand";

  return (
    <div className={`product-mark ${tone} ${large ? "product-mark-large" : ""}`}>
      <span className="product-mark-code">{letters}</span>
      <div className="product-mark-grid" aria-hidden="true">
        <i /><i /><i /><i />
      </div>
      <span className="product-mark-caption">TOKOFILE / {product.badge}</span>
    </div>
  );
}
