// components/ProductHighlights.jsx
import ProductCard from "./ProductCard";

const sample = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  title: `Smart gadget ${i + 1} — top seller`,
  price: (799 + i * 120),
  image: "/placeholder.png",
}));

export default function ProductHighlights() {
  return (
    <section id="product-highlights" className="py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">Product Highlights</h3>
          <div className="text-sm text-gray-600">Best picks for you</div>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {sample.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
