export interface Part {
  id: string;
  name: string;
  brand: string;
  category: 'Engine' | 'Body' | 'Performance' | 'Accessories';
  subCategory: string;
  price: number;
  imageUrl: string;
  sku: string;
  description: string;
  specs: string[];
  fitmentNote: string;
  isVerified: boolean;
}

export interface Mechanic {
  id: string;
  name: string;
  location: string;
  phone: string;
}

export interface CategorySpec {
  id: string;
  name: string;
  count: number;
  icon: string;
}
