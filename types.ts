
export interface Artisan {
  id: string;
  name: string;
  location: string;
  experience: string;
  specialty: string;
  verifiedBy: string;
  bio: string;
  rating: number;
  imageUrl: string;
  address?: string;
  phone?: string;
  email?: string;
}

export interface AiTool {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  artisanName: string;
  artisanId: string;
  category: string;
  rating: number;
  currentPrice: number;
  originalPrice: number;
  imageUrl: string;
  inStock: boolean;
  stockQuantity: number;
  createdAt?: any;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: any;
  artisanIds: string[]; // To easily filter orders for artisans
}

export interface DailyEarning {
  date: string;
  amount: number;
  orderCount: number;
}

export interface CartItem extends Product {
  quantity: number;
  attributes?: Record<string, string>;
}

export interface Artifact {
  id: string;
  name: string;
  category: 'Textiles' | 'Pottery' | 'Metalwork' | 'Wood & Bamboo';
  region: string;
  period: string;
  materials: string;
  significance: string;
  fact: string;
  imageUrl: string;
}
