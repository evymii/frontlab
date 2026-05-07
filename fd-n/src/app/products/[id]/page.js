import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProduct(id);
  return {
    title: product ? `${product.name} — fd-n` : "Product not found",
  };
}

export default async function ProductDetail({ params }) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) notFound();

  return (
    <section className="flex flex-col gap-6 py-6">
      <Link
        href="/products"
        className="text-sm text-blue-600 hover:underline w-fit"
      >
        ← Back to products
      </Link>

      <article className="overflow-hidden bg-white border border-gray-200 rounded-xl">
        {product.image ? (
          <div className="relative w-full bg-gray-100 h-72">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        ) : (
          <div className="flex items-center justify-center w-full h-48 bg-linear-to-br from-blue-100 to-blue-50">
            <span className="text-5xl text-blue-400">✦</span>
          </div>
        )}

        <div className="flex flex-col gap-4 p-6">
          <div>
            <p className="mb-1 text-xs text-gray-500">Product #{product.id}</p>
            <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
            <p className="mt-2 text-lg font-semibold text-blue-600">
              ₮{product.price.toLocaleString()}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="px-4 py-2 text-sm font-medium text-gray-700 transition border border-gray-300 rounded-full hover:border-gray-900 hover:text-gray-900"
            >
              ← Back to products
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
}
