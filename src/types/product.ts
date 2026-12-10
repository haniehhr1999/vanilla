export type CatalogCategory = {
  id: string;
  label: string;
  emoji: string;
};

export type Product = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: string;
  price: number;
  weight: string;
  ingredients: string[];
  popular?: boolean;
  image: string;
  imageAlt: string;
};

export type Catalog = {
  categories: CatalogCategory[];
  products: Product[];
};
