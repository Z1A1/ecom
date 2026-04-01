export interface CartItemType {
  id: string;
  name: string;
  brand: string;
  variant: string;
  price: number;
  originalPrice: number;
  quantity: number;
  isOutOfStock?: boolean;
}

export interface ProductType {
  id: string;
  name: string;
  brand: string;
  size: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  hasOptions: boolean;
  description?: string;
}

export interface ProductOptionType {
  id: string;
  size: string;
  price: number;
  originalPrice: number;
  quantity: number;
}

export interface CouponType {
  id: string;
  code: string;
  discount: number;
  description: string;
  applied: boolean;
}

export type RootStackParamList = {
  Cart: undefined;
  ProductDetail: { product: ProductType };
};
