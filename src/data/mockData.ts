import { CartItemType, CouponType, ProductOptionType, ProductType } from '../types';

export const mockCartItems: CartItemType[] = [
  {
    id: '1',
    name: 'Gold Premium Assam Tea Rich Taste & Irresistible',
    brand: 'Tata Tea',
    variant: '3 x 1kg',
    price: 199,
    originalPrice: 199,
    quantity: 1,
  },
  {
    id: '2',
    name: 'Gold Premium Assam Tea Rich Taste & Irresistible',
    brand: 'Tata Tea',
    variant: '3 x 1kg',
    price: 199,
    originalPrice: 199,
    quantity: 1,
  },
  {
    id: '3',
    name: 'Gold Premium Assam Tea Rich Taste & Irresistible',
    brand: 'Tata Tea',
    variant: '3 x 1kg',
    price: 199,
    originalPrice: 199,
    quantity: 1,
  },
  {
    id: '4',
    name: 'Gold Premium Assam Tea Rich Taste & Irresistible',
    brand: 'Tata Tea',
    variant: '3 x 1kg',
    price: 199,
    originalPrice: 199,
    quantity: 1,
  },
];

export const mockSuggestedProducts: ProductType[] = [
  {
    id: 'p1',
    name: 'Gold Premium Assam Tea Rich...',
    brand: 'Tata Tea',
    size: '1kg',
    price: 444,
    originalPrice: 444,
    discountPercent: 52,
    hasOptions: true,
  },
  {
    id: 'p2',
    name: 'Gold Premium Assam Tea Rich...',
    brand: 'Tata Tea',
    size: '1kg',
    price: 444,
    originalPrice: 444,
    discountPercent: 52,
    hasOptions: true,
  },
  {
    id: 'p3',
    name: 'Organic apple',
    brand: 'Tata Tea',
    size: '1kg',
    price: 444,
    originalPrice: 444,
    discountPercent: 52,
    hasOptions: false,
  },
  {
    id: 'p4',
    name: 'Gold Premium Assam Tea Rich...',
    brand: 'Tata Tea',
    size: '1kg',
    price: 444,
    originalPrice: 444,
    discountPercent: 52,
    hasOptions: true,
  },
];

export const mockCoupons: CouponType[] = [
  {
    id: 'c1',
    code: 'ABCDEFGHI',
    discount: 250,
    description: 'Add items worth ₹20 to avail this offer',
    applied: false,
  },
  {
    id: 'c2',
    code: 'ABCDEFGHI',
    discount: 250,
    description: 'Upto ₹120 on orders above ₹1200',
    applied: true,
  },
  {
    id: 'c3',
    code: 'ABCDEFGHI',
    discount: 250,
    description: 'Upto ₹120 on orders above ₹1200',
    applied: false,
  },
];

export const mockProductDetail: ProductType = {
  id: 'pd1',
  name: 'Dairy milk Silk Chocolate Bar',
  brand: 'Cadbury',
  size: '64 g',
  price: 444,
  originalPrice: 444,
  discountPercent: 52,
  hasOptions: true,
  description:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
};

export const mockProductOptions: ProductOptionType[] = [
  { id: 'o1', size: '3X1kg', price: 444, originalPrice: 444, quantity: 1 },
  { id: 'o2', size: '3X1kg', price: 444, originalPrice: 444, quantity: 0 },
];
