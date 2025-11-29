// components/Features.jsx
export default function Features() {
  const items = [
    { title: "Fast Delivery", body: "Same-day or next-day delivery across major cities." },
    { title: "Secure Payments", body: "Trusted payment options with encrypted checkout." },
    { title: "Easy Returns", body: "Return within 14 days, simple and quick refunds." },
  ];

  return (
    <section id="features" className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center">Why customers choose us</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <div key={i} className="p-6 border rounded-lg text-center hover:shadow-lg transition">
              <div className="text-xl font-semibold">{it.title}</div>
              <p className="mt-2 text-sm text-gray-600">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
