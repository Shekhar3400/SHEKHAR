// components/Hero.jsx
export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Everything you want — delivered fast.
          </h1>
          <p className="mt-4 text-lg text-white/90 max-w-xl">
            Find the best deals across Electronics, Fashion, Home & more. Trusted sellers, secure payments, and easy returns.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#product-highlights" className="inline-block bg-yellow-400 text-indigo-900 px-6 py-3 rounded-full font-semibold shadow">Shop Deals</a>
            <a href="#features" className="inline-block border border-white/30 px-6 py-3 rounded-full">Why AutoBotWa</a>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 max-w-sm">
            <div className="text-center">
              <div className="text-lg font-bold">Free</div>
              <div className="text-sm">Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">Secure</div>
              <div className="text-sm">Payments</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">Easy</div>
              <div className="text-sm">Returns</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-full max-w-md bg-white/10 p-6 rounded-2xl shadow-inner">
            <div className="bg-white rounded-lg overflow-hidden">
              <img src="/placeholder.png" alt="promo" className="w-full object-cover" />
            </div>
            <div className="mt-4 text-center">
              <div className="text-sm text-white/90 font-semibold">Deal of the day</div>
              <div className="text-lg text-white mt-2">Smartphone XYZ — ₹9,999</div>
              <a className="inline-block mt-3 bg-yellow-400 text-indigo-900 px-4 py-2 rounded">Buy Now</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
