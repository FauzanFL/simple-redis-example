import { Product } from "@/type/schema";

const products = [
  {
    id: "101",
    name: "MacBook Air M2",
    description:
      "A thin and light laptop with a powerful and efficient M2 chip.",
    price: 1500,
    specifications: {
      processor: "Apple M2",
      ram: "8GB",
      storage: "256GB SSD",
      display: "13.6-inch Liquid Retina",
      graphics: "Integrated 8-core GPU",
    },
  },
  {
    id: "102",
    name: "Dell XPS 13 Plus",
    description:
      "Minimalist design with high performance, perfect for creative professionals.",
    price: 1800,
    specifications: {
      processor: "Intel Core i7-1260P",
      ram: "16GB",
      storage: "512GB SSD",
      display: "13.4-inch OLED",
      graphics: "Intel Iris Xe Graphics",
    },
  },
  {
    id: "103",
    name: "Lenovo ThinkPad X1 Carbon Gen 10",
    description:
      "A legendary business laptop with exceptional battery life and a comfortable keyboard.",
    price: 2000,
    specifications: {
      processor: "Intel Core i7-1280P",
      ram: "32GB",
      storage: "1TB SSD",
      display: "14-inch WUXGA",
      graphics: "Intel Iris Xe Graphics",
    },
  },
  {
    id: "104",
    name: "HP Spectre x360 14",
    description:
      "A premium 2-in-1 laptop with a stunning OLED display and elegant design.",
    price: 1650,
    specifications: {
      processor: "Intel Core i7-1255U",
      ram: "16GB",
      storage: "1TB SSD",
      display: "13.5-inch OLED",
      graphics: "Intel Iris Xe Graphics",
    },
  },
  {
    id: "105",
    name: "ASUS ROG Zephyrus G14",
    description:
      "A compact gaming laptop with fast performance for gaming and content creation.",
    price: 1700,
    specifications: {
      processor: "AMD Ryzen 9 6900HS",
      ram: "16GB",
      storage: "1TB SSD",
      display: "14-inch QHD",
      graphics: "NVIDIA GeForce RTX 3060",
    },
  },
  {
    id: "106",
    name: "Microsoft Surface Laptop Studio",
    description:
      "An innovative laptop with a flexible hinge design for multiple modes of use.",
    price: 2100,
    specifications: {
      processor: "Intel Core i7-11370H",
      ram: "32GB",
      storage: "1TB SSD",
      display: "14.4-inch PixelSense Flow",
      graphics: "NVIDIA GeForce RTX 3050 Ti",
    },
  },
  {
    id: "107",
    name: "Razer Blade 15",
    description:
      "A super-thin and stylish gaming laptop with top-tier graphics performance.",
    price: 2500,
    specifications: {
      processor: "Intel Core i9-12900H",
      ram: "16GB",
      storage: "1TB SSD",
      display: "15.6-inch QHD",
      graphics: "NVIDIA GeForce RTX 3070 Ti",
    },
  },
  {
    id: "108",
    name: "Acer Predator Helios 300",
    description:
      "A robust gaming laptop with efficient cooling and powerful specs.",
    price: 1300,
    specifications: {
      processor: "Intel Core i7-12700H",
      ram: "16GB",
      storage: "512GB SSD",
      display: "15.6-inch FHD",
      graphics: "NVIDIA GeForce RTX 3060",
    },
  },
  {
    id: "109",
    name: "ASUS ZenBook Pro Duo 15",
    description:
      "A dual-screen laptop, ideal for multitasking and creative workflows.",
    price: 2300,
    specifications: {
      processor: "Intel Core i9-12900H",
      ram: "32GB",
      storage: "1TB SSD",
      display: "15.6-inch OLED + ScreenPad Plus",
      graphics: "NVIDIA GeForce RTX 3070 Ti",
    },
  },
  {
    id: "110",
    name: "Lenovo Yoga Slim 7 Pro",
    description:
      "A thin multimedia laptop with solid performance for work and entertainment.",
    price: 1100,
    specifications: {
      processor: "AMD Ryzen 7 5800H",
      ram: "16GB",
      storage: "512GB SSD",
      display: "14-inch OLED",
      graphics: "AMD Radeon Graphics",
    },
  },
];

export const fetchProductFromDatabase = async (productId: string) => {
  return new Promise<Product | null>((resolve) => {
    setTimeout(() => {
      console.log(`[DB]: Retrieve product ${productId} from database`);
      const product = products.find((value) => value.id == productId);
      resolve(product || null);
    }, 2000); // Delay 2 second simulation
  });
};

export const fetchAllProductFromDatabase = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("[DB] Retreive all product from database");
      resolve(products);
    }, 2000); // Delay 2 second simulation
  });
};
