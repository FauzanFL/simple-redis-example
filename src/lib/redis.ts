import { createClient, RedisClientType } from "redis";

const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";

let client: RedisClientType | null = null;

export async function getRedisClient(): Promise<RedisClientType> {
  if (!client || !client.isReady) {
    client = createClient({
      url: REDIS_URL,
    });

    client.on("error", (err) => console.error("Redis Client Error: ", err));

    try {
      await client.connect();
      console.log("Connected to Redis!");
    } catch (err) {
      console.error("Failed to connect to Redis: ", err);
      throw err;
    }
  }
  return client;
}
