import { fetchProductFromDatabase } from "@/lib/database";
import { getRedisClient } from "@/lib/redis";
import { NextResponse } from "next/server";

export default async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const productId = params.id;
  const cacheKey = `product:${productId}`;
  const CACHE_TTL = 3600;

  if (req.method === "GET") {
    let client;
    try {
      client = await getRedisClient();
      const cachedProduct = await client.get(cacheKey);

      if (cachedProduct) {
        return NextResponse.json(JSON.parse(cachedProduct));
      } else {
        const product = await fetchProductFromDatabase(productId);

        if (product) {
          await client.setEx(cacheKey, CACHE_TTL, JSON.stringify(product));
          return NextResponse.json(product);
        } else {
          return NextResponse.json(
            { message: "Produk tidak ditemukan." },
            { status: 404 }
          );
        }
      }
    } catch (err) {
      console.error("Error in API route: ", err);
      return NextResponse.json(
        { message: "Internal server error." },
        { status: 500 }
      );
    }
  }
}
