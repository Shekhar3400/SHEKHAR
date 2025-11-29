// components/ProductCard.jsx
export default function ProductCard({ p }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden border hover:shadow-lg transition">
      <div className="aspect-[1/1] flex items-center justify-center bg-gray-50">
        <img src={p.image || "/placeholder.png"} alt={p.title} className="object-contain max-h-full" />
      </div>
      <div className="p-3">
        <div className="text-sm font-semibold line-clamp-2">{p.title}</div>
        <div className="mt-2 flex items-baseline justify-between">
          <div>
            <div className="text-base font-bold">₹{p.price}</div>
            <div className="text-xs text-gray-500">Free delivery</div>
          </div>
          <button className="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm">Add</button>
        </div>
      </div>
    </div>
  );
}
