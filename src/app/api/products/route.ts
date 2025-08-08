import { fetchAllProductFromDatabase } from "@/lib/database";
import { getRedisClient } from "@/lib/redis";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const cacheKey = "all_products";
  const CACHE_TTL = 3600;

  let client;
  try {
    client = await getRedisClient();
    const cachedProducts = await client.get(cacheKey);

    if (cachedProducts) {
      return NextResponse.json(JSON.parse(cachedProducts));
    } else {
      const products = await fetchAllProductFromDatabase();
      await client.setEx(cacheKey, CACHE_TTL, JSON.stringify(products));
      return NextResponse.json(products);
    }
  } catch (err) {
    console.log("Error in products API route: ", err);
    const products = await fetchAllProductFromDatabase();
    return NextResponse.json(products);
  }
}
