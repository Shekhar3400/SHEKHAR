// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="text-white font-bold">AutoBotWa</div>
          <div className="text-sm mt-2">Shop the best products with confidence.</div>
        </div>
        <div>
          <div className="font-semibold">Company</div>
          <div className="mt-2 text-sm">About • Careers • Blog</div>
        </div>
        <div>
          <div className="font-semibold">Support</div>
          <div className="mt-2 text-sm">Help Center • Contact</div>
        </div>
      </div>
      <div className="border-t border-slate-800 text-center py-4 text-sm">© {new Date().getFullYear()} AutoBotWa</div>
    </footer>
  );
}
