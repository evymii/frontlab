"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ClientPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error("Failed to load posts");
        const data = await res.json();
        setPosts(data.slice(0, 20));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Алдаа гарлаа");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="flex flex-col max-w-6xl gap-8 px-5 py-8 mx-auto">
      <div className="flex flex-col gap-3">
        <p className="text-sm text-gray-500">/posts/client</p>
        <h1 className="text-3xl font-bold text-gray-900">
          Posts list (Client-side)
        </h1>
        <p className="max-w-2xl text-sm text-gray-600">
          Энэ хуудас нь browser дээр `useEffect` ашиглан data-г client-side
          fetch хийж байна. Loading state, error state, мөн UI-ийн интерактив
          шинжийг харуулна.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/posts"
            className="text-sm font-medium text-blue-700 underline"
          >
            Server-side posts руу буцах
          </Link>
        </div>
      </div>

      {loading && (
        <div className="p-6 text-center text-gray-700 border border-gray-200 rounded-2xl bg-gray-50">
          Loading posts...
        </div>
      )}

      {error && (
        <div className="p-6 text-center text-red-600 border border-red-200 rounded-2xl bg-red-50">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid gap-4">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/posts/${post.id}`}
              className="block p-5 transition border border-gray-200 shadow-sm rounded-2xl hover:border-blue-400 hover:shadow-md"
            >
              <p className="text-xs text-gray-500">#{post.id}</p>
              <h2 className="mt-2 text-xl font-semibold text-gray-900">
                {post.title}
              </h2>
              <p className="mt-3 text-sm text-gray-600 line-clamp-3">
                {post.body}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
