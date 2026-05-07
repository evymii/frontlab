import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import { products, formatPrice } from "@/data/products";

export default function Home() {
  const hero = products.find((p) => p.featured) || products[0];
  const grid = products.filter((p) => p.id !== hero.id);

  return (
    <div className="max-w-6xl mx-auto px-5 py-6 flex flex-col gap-10">
      {/* Hero banner */}
      <Link
        href={`/products/${hero.id}`}
        className="relative block w-full aspect-video rounded-lg overflow-hidden bg-gray-100"
      >
        <Image
          src={hero.image}
          alt={hero.name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <p className="text-sm">{hero.name}</p>
          <p className="text-xl font-bold">{formatPrice(hero.price)}</p>
        </div>
      </Link>

      {/* Product grid (4 cols) */}
      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {grid.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Mixed grid: 2 small + 1 large featured */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
        <div className="grid grid-cols-2 gap-4 sm:col-span-2">
          {grid.slice(4, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="hidden sm:block">
          {grid[0] && (
            <Link
              href={`/products/${grid[0].id}`}
              className="group block relative w-full h-full min-h-100 rounded-md overflow-hidden bg-gray-100"
            >
              <Image
                src={grid[0].image}
                alt={grid[0].name}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-3 left-3 text-white drop-shadow">
                <p className="text-xs">{grid[0].name}</p>
                <p className="text-sm font-semibold">
                  {formatPrice(grid[0].price)}
                </p>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* Bottom 4-col grid */}
      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {grid.slice(0, 4).map((product) => (
            <ProductCard key={`b-${product.id}`} product={product} />
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900">
          Lab 12: Posts demo
        </h2>
        <p className="mt-2 text-sm text-gray-600 max-w-2xl">
          Энэ хэсэг нь `/posts` болон `/posts/client` хоёр өөр fetch арга
          (server-side vs client-side) харуулах жишээ.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/posts"
            className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:border-blue-500 hover:text-blue-700 transition"
          >
            Server-side posts
          </Link>
          <Link
            href="/posts/client"
            className="rounded-full border border-blue-500 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100 transition"
          >
            Client-side posts
          </Link>
          <Link
            href="/movies"
            className="rounded-full border border-green-500 bg-green-50 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-100 transition"
          >
            Free Studio Ghibli movies
          </Link>
        </div>
      </section>

      <div className="flex justify-center">
        <Link
          href="/products"
          className="px-5 py-2 text-sm font-medium rounded-full border border-gray-300 hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
        >
          Бүх бүтээгдэхүүн →
        </Link>
      </div>
    </div>
  );
}
