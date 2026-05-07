import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export const metadata = {
  title: "Products — ECOMMERCE",
};

export default function ProductsPage() {
  return (
    <div className="flex flex-col max-w-6xl gap-6 px-5 py-8 mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Бүх бүтээгдэхүүн</h1>
        <p className="mt-1 text-sm text-gray-500">
          {products.length} бүтээгдэхүүн
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
