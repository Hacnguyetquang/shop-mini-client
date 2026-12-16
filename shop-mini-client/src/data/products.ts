export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  categoryId?: number;
  stock: number;
  description?: string;
};