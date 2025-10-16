export type Product = {
  id: number;
  name: string;
  price: number; // in cents
  imageUrl: string;
  description: string;
};

export const products: Product[] = Array.from({ length: 30 }).map((_, i) => {
  const id = i + 1;
  return {
    id,
    name: `Produto ${id}`,
    price: 1999 + id * 137,
    imageUrl: `https://picsum.photos/seed/prod-${id}/400/300`,
    description: `Descrição do produto ${id}. Este é um item mockado para fins de demonstração.`,
  };
});
