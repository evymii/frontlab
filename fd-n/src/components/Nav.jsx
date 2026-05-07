'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Nav() {
  const pathname = usePathname()
  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header className="bg-black text-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-5 py-3 flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-xs">
            ✦
          </span>
          <span className="text-sm font-bold tracking-wide">ECOMMERCE</span>
        </Link>

        <Link
          href="/products"
          className={`text-xs hidden sm:inline ${
            isActive('/products') ? 'text-white' : 'text-white/60 hover:text-white'
          }`}
        >
          Каталог
        </Link>

        <div className="flex-1 max-w-md mx-auto hidden sm:block">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-xs">
              🔍
            </span>
            <input
              type="text"
              placeholder="Бүтээгдэхүүн хайх"
              className="w-full bg-white/10 text-white text-xs rounded-full pl-8 pr-4 py-2 outline-none placeholder:text-white/40 focus:bg-white/15"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 ml-auto shrink-0">
          <button
            aria-label="Favorites"
            className="text-white/70 hover:text-white text-base cursor-pointer"
          >
            ♡
          </button>
          <button
            aria-label="Cart"
            className="text-white/70 hover:text-white text-base cursor-pointer"
          >
            🛒
          </button>
          <Link
            href="/about"
            className={`hidden sm:inline text-xs ${
              isActive('/about')
                ? 'text-white'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Бүртгүүлэх
          </Link>
          <button className="px-3 py-1.5 text-xs font-medium rounded-full bg-blue-500 hover:bg-blue-600 transition-colors cursor-pointer">
            Нэвтрэх
          </button>
        </div>
      </div>
    </header>
  )
}
