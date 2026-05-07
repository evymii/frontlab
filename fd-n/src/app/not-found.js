import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-20 flex flex-col items-center text-center gap-3">
      <p className="text-5xl font-bold text-gray-900">404</p>
      <h1 className="text-lg font-bold text-gray-900">Хуудас олдсонгүй</h1>
      <p className="text-sm text-gray-500">
        Таны хайсан хуудас байхгүй байна.
      </p>
      <Link
        href="/"
        className="mt-3 px-5 py-2.5 text-sm font-medium rounded-full bg-gray-900 text-white hover:bg-gray-800 transition-colors"
      >
        Нүүр рүү буцах
      </Link>
    </div>
  )
}
