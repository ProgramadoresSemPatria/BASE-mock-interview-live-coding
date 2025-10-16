export type Product = {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
};

export type PaginatedProducts = {
  data: Product[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

const BASE_URL = "http://localhost:3000";

// TODO: implementar a chamada real quando a rota existir
export async function fetchProducts(params: {
  page: number;
  limit: number;
}): Promise<PaginatedProducts> {
  return {} as PaginatedProducts;
}
