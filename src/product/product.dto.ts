export interface CreateProductDTO {
  title: string;
  image: string;
  description: string;
  price: number;
  notes?: string;
}

export type UpdateProductDTO = Partial<CreateProductDTO>;
