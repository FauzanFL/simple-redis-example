export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  specifications: {
    processor: string;
    ram: string;
    storage: string;
    display: string;
    graphics: string;
  };
};
