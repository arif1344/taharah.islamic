export type CategoryId =
  | 'quran-books'
  | 'prayer-mat-tasbih'
  | 'islamic-attire'
  | 'attar-fragrance'
  | 'honey-dates'
  | 'saffron'
  | 'islamic-gifts';

export type VisualKind =
  | 'image'
  | 'quran-set'
  | 'islamic-book'
  | 'panjabi-kufi'
  | 'kufi-cap'
  | 'honey-jar'
  | 'ajwa-dates'
  | 'saffron-jar'
  | 'lantern-gift';

export interface ProductMedia {
  id: string;
  label: string;
  kind: VisualKind;
  src?: string;
  alt: string;
  accentHex?: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  swatchHex: string;
  priceDelta?: number;
}

export interface QualitySpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortSubtitle: string;
  categoryId: CategoryId;
  categoryName: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  originCountry: string;
  qualityGrade: string;
  media: ProductMedia[];
  variants?: ProductVariant[];
  description: string;
  highlights: string[];
  qualitySpecs: QualitySpec[];
  usageInstructions: string[];
  storageMethod: string[];
}

export interface Category {
  id: CategoryId;
  name: string;
  shortLabel: string;
  itemCountLabel: string;
  visualKind: VisualKind;
  imageSrc?: string;
}

export interface CartItem {
  productId: string;
  variantId?: string;
  variantName?: string;
  quantity: number;
}

export interface OrderReceipt {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: 'cod' | 'bkash' | 'nagad';
  items: Array<{
    name: string;
    variantName?: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  deliveryCharge: number;
  total: number;
  createdAt: string;
}
