export type Category = "chocolate" | "sweets";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
