import Link from 'next/link'
import { getPosts } from '@/services/postsApi'

export const metadata = {
  title: 'Posts — Lab 12',
  description: 'Server-side fetched JSONPlaceholder posts list for Lab 12.',
}

export default async function PostsPage() {
  const posts = await getPosts()

  return (
    <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="text-sm text-gray-500">/posts</p>
        <h1 className="text-3xl font-bold text-gray-900">Posts list (Server-side)</h1>
        <p className="text-sm text-gray-600 max-w-2xl">
          Энэ хуудас нь Next.js App Router дээр `fetch()` ашиглан серверээс data авна.
          HTML-д data өмнө нь бэлэн бичигдэнэ.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/posts/client"
            className="text-sm font-medium text-blue-700 underline"
          >
            Client-side fetch жишээ рүү шилжих
          </Link>
        </div>
      </div>

      <div className="grid gap-4">
        {posts.slice(0, 20).map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.id}`}
            className="block rounded-2xl border border-gray-200 p-5 shadow-sm hover:border-blue-400 hover:shadow-md transition"
          >
            <p className="text-xs text-gray-500">#{post.id}</p>
            <h2 className="mt-2 text-xl font-semibold text-gray-900">{post.title}</h2>
            <p className="mt-3 text-sm text-gray-600 line-clamp-3">
              {post.body}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
