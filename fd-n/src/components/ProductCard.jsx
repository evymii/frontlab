import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/data/products";

export default function ProductCard({ product, aspect = "square" }) {
  const aspectClass =
    aspect === "tall"
      ? "aspect-[3/4]"
      : aspect === "wide"
        ? "aspect-[4/3]"
        : "aspect-square";

  return (
    <Link
      href={`/products/${product.id}`}
      className="flex flex-col gap-2 group"
    >
      <div
        className={`relative w-full ${aspectClass} bg-gray-100 rounded-md overflow-hidden`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <span
          aria-hidden="true"
          className="absolute flex items-center justify-center text-sm rounded-full shadow-sm top-2 right-2 w-7 h-7 bg-white/90"
        >
          ♡
        </span>
        {product.sale && (
          <span className="absolute bottom-2 left-2 px-2 py-0.5 text-[10px] font-medium rounded bg-white text-red-500 shadow-sm">
            Хямдрал {product.sale}%
          </span>
        )}
      </div>

      <div>
        <p className="text-xs text-gray-700">{product.name}</p>
        <p className="text-xs font-semibold text-gray-900">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
