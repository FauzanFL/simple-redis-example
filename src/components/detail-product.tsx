import { fetchProductFromDatabase } from "@/lib/database";
import { getRedisClient } from "@/lib/redis";
import { Product } from "@/type/schema";

async function getProduct(id: string): Promise<Product | null> {
  const cacheKey = `product-ssr:${id}`;
  const CACHE_TTL = 3600;

  let client;
  try {
    client = await getRedisClient();
    const cachedProduct = await client.get(cacheKey);

    if (cachedProduct) {
      return JSON.parse(cachedProduct);
    } else {
      const product = await fetchProductFromDatabase(id);
      if (product) {
        await client.setEx(cacheKey, CACHE_TTL, JSON.stringify(product));
      }
      return product;
    }
  } catch (err) {
    console.error("Error fetching product");
    return fetchProductFromDatabase(id);
  }
}

export default async function DetailProduct({ id }: { id: string }) {
  const product = await getProduct(id);

  if (!product) {
    return (
      <div className="p-5 text-4xl flex justify-center items-center font-bold text-gray-700 h-screen">
        <p>Product not found!</p>
      </div>
    );
  }

  return (
    <div className="p-5 border border-gray-200 shadow-sm rounded-lg max-w-xl">
      <h2 className="text-center font-black text-3xl mb-2">{product.name}</h2>
      <p className="text-center mb-5">{product.description}</p>
      <div className="text-lg space-y-1">
        <p>
          <strong>Price:</strong> ${product.price} USD
        </p>
        <div className="space-y-1">
          <strong>Specifications:</strong>
          <ul className="list-disc list-inside ml-2 space-y-1">
            <li>
              <strong>Processor:</strong> {product.specifications.processor}
            </li>
            <li>
              <strong>RAM:</strong> {product.specifications.ram}
            </li>
            <li>
              <strong>Storage:</strong> {product.specifications.storage}
            </li>
            <li>
              <strong>Display:</strong> {product.specifications.display}
            </li>
            <li>
              <strong>Graphics:</strong> {product.specifications.graphics}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
