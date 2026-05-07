export default function Footer() {
  return (
    <footer className="bg-black text-white mt-12">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-base">
            ✦
          </span>
        </div>

        <div className="flex flex-col gap-2 text-sm text-white/70">
          <a href="tel:+97699871234" className="hover:text-white">
            📞 (976) 9987-1234
          </a>
          <a href="mailto:contact@ecommerce.mn" className="hover:text-white">
            ✉ contact@ecommerce.mn
          </a>
        </div>

        <div className="flex gap-3 text-white/70">
          <a href="#" aria-label="Facebook" className="hover:text-white">f</a>
          <a href="#" aria-label="Instagram" className="hover:text-white">ig</a>
          <a href="#" aria-label="Twitter" className="hover:text-white">tw</a>
          <a href="#" aria-label="LinkedIn" className="hover:text-white">in</a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="max-w-6xl mx-auto px-5 py-3 text-[11px] text-white/50">
          © 2026 Ecommerce MN
        </p>
      </div>
    </footer>
  )
}
