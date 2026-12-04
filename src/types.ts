export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  categoryType: string;
  images: string[];
  description: string;
  brand: string;
  mrp: number;
  sellingPrice: number;
  discountPercentage: number;
  stock: number;
  specifications: Record<string, string>;
  ratings: number;
  reviewCount: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  type: string;
  image: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  product?: Product;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  paymentMethod: 'COD' | 'Razorpay';
  paymentStatus: 'Pending' | 'Completed' | 'Refunded';
  status: string;
  createdAt: string;
  trackingHistory: {
    status: string;
    time: string;
  }[];
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}
