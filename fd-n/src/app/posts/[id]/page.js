import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost, getPosts } from '@/services/postsApi'

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({ id: String(post.id) }))
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.id)
  if (!post) {
    return {
      title: 'Post not found — Lab 12',
      description: 'The requested post could not be found.',
    }
  }

  return {
    title: `${post.title} — Post`,
    description: post.body.slice(0, 150),
    openGraph: {
      title: `${post.title} — Post`,
      description: post.body.slice(0, 150),
    },
  }
}

export default async function PostDetailPage({ params }) {
  const post = await getPost(params.id)

  if (!post) {
    notFound()
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-8 flex flex-col gap-8">
      <div>
        <p className="text-sm text-gray-500">/posts/{params.id}</p>
        <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
        <p className="mt-4 text-sm text-gray-600">Post ID: {post.id}</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <p className="text-base leading-relaxed text-gray-700">{post.body}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/posts"
          className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:border-gray-900 hover:text-gray-900 transition"
        >
          ← Back to posts
        </Link>
        <Link
          href="/posts/client"
          className="rounded-full border border-blue-500 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100 transition"
        >
          Client fetch example
        </Link>
      </div>
    </div>
  )
}
