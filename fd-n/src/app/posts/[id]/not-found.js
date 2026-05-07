import Link from 'next/link'

export default function PostNotFound() {
  return (
    <div className="min-h-[calc(100vh-6rem)] flex items-center justify-center px-5 py-10">
      <div className="max-w-md w-full rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm text-gray-500 uppercase tracking-[0.2em]">Post not found</p>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">Хуудас олдсонгүй</h1>
        <p className="mt-3 text-sm text-gray-600">
          Энэ ID-тай пост олдсонгүй. Өөр post дээр буцах уу.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/posts"
            className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
          >
            Back to posts
          </Link>
        </div>
      </div>
    </div>
  )
}
