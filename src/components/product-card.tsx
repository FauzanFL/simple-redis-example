import { Product } from "@/type/schema";
import Link from "next/link";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <>
      <Link
        href={`http://localhost:3000/products/${product.id}`}
        className="p-4 rounded-lg space-y-2 text-center shadow-lg hover:bg-gray-200 dark:hover:bg-gray-800 hover:shadow-xl duration-300 border border-gray-200"
      >
        <h2 className="font-bold text-2xl">{product.name}</h2>
        <p>{product.description}</p>
        <p>
          Price: <span className="font-semibold">${product.price}</span> USD
        </p>
      </Link>
    </>
  );
}
