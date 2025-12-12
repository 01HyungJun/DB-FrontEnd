export interface Category {
  categoryId: number;
  name: string;
  description: string | null;
}

export interface GetCategoriesData {
  categories: Category[];
}