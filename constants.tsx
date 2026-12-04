
import React from 'react';
import { Artisan, AiTool, Product, CartItem } from './types';

export const ARTISANS: Artisan[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    location: 'Varanasi, Uttar Pradesh',
    experience: '15+ years',
    specialty: 'Banarasi Silk Sarees',
    verifiedBy: 'Bhadohi Gram Panchayat',
    bio: 'Fourth-generation weaver preserving ancient techniques with modern designs.',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
    address: 'Plot 42, Weavers Colony, Varanasi, UP 221001',
    phone: '+91 98765 43210',
    email: 'priya.sharma@handloom.in'
  },
  {
    id: '2',
    name: 'Ramesh Kumar',
    location: 'Jaipur, Rajasthan',
    experience: '20+ years',
    specialty: 'Traditional Ceramic Art',
    verifiedBy: 'Sanganer Gram Panchayat',
    bio: 'Master potter creating contemporary pieces rooted in Mughal traditions.',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1590059345200-e220e87d1dfc?auto=format&fit=crop&q=80&w=800',
    address: 'Artisan Hub, Block C, Jaipur, Rajasthan 302001',
    phone: '+91 87654 32109',
    email: 'ramesh.kumar@jaipurpottery.com'
  },
  {
    id: '3',
    name: 'Meera Devi',
    location: 'Madhubani, Bihar',
    experience: '12+ years',
    specialty: 'Folk Art & Storytelling',
    verifiedBy: 'Madhubani Gram Panchayat',
    bio: 'Award-winning artist bringing ancient stories to life through vibrant colors.',
    rating: 5.0,
    imageUrl: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=800',
    address: 'Village Jitwarpur, Madhubani Dist, Bihar 847211',
    phone: '+91 76543 21098',
    email: 'meera.devi@madhubaniart.org'
  }
];

export const ALL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Handwoven Silk Saree',
    artisanName: 'Priya Sharma',
    artisanId: '1',
    category: 'Handloom Weaving',
    rating: 4.9,
    currentPrice: 12500,
    originalPrice: 15000,
    imageUrl: 'https://images.unsplash.com/photo-1610030469668-935102a9e55c?auto=format&fit=crop&q=80&w=800',
    inStock: true,
    stockQuantity: 10
  },
  {
    id: 'p1-2',
    name: 'Cotton Handloom दुपट्टा',
    artisanName: 'Priya Sharma',
    artisanId: '1',
    category: 'Handloom Weaving',
    rating: 4.7,
    currentPrice: 1800,
    originalPrice: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1598033129183-c4f50c717658?auto=format&fit=crop&q=80&w=800',
    inStock: true,
    stockQuantity: 45
  },
  {
    id: 'p2',
    name: 'Blue Pottery Vase Set',
    artisanName: 'Ramesh Kumar',
    artisanId: '2',
    category: 'Blue Pottery',
    rating: 4.8,
    currentPrice: 3200,
    originalPrice: 4000,
    imageUrl: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=800',
    inStock: true,
    stockQuantity: 12
  },
  {
    id: 'p2-2',
    name: 'Ceramic Tea Pot',
    artisanName: 'Ramesh Kumar',
    artisanId: '2',
    category: 'Pottery',
    rating: 4.9,
    currentPrice: 2400,
    originalPrice: 2800,
    imageUrl: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=800',
    inStock: true,
    stockQuantity: 8
  },
  {
    id: 'p3',
    name: 'Madhubani Canvas Art',
    artisanName: 'Meera Devi',
    artisanId: '3',
    category: 'Madhubani Painting',
    rating: 4.7,
    currentPrice: 2800,
    originalPrice: 3500,
    imageUrl: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=800',
    inStock: true,
    stockQuantity: 5
  }
];

export const WISHLIST_ITEMS: Product[] = [
  ALL_PRODUCTS[0],
  ALL_PRODUCTS[2],
  ALL_PRODUCTS[4],
];

export const CART_ITEMS: CartItem[] = [
  {
    id: 'c1',
    name: 'Handwoven Cotton Kurta',
    artisanName: 'Priya Sharma',
    artisanId: '1',
    category: 'Handloom Weaving',
    rating: 4.8,
    currentPrice: 2500,
    originalPrice: 3000,
    quantity: 2,
    imageUrl: 'https://images.unsplash.com/photo-1598033129183-c4f50c717658?auto=format&fit=crop&q=80&w=400',
    inStock: true,
    stockQuantity: 20,
    attributes: {
      'Size': 'L',
      'Color': 'Indigo Blue'
    }
  },
  {
    id: 'c2',
    name: 'Terracotta Tea Set',
    artisanName: 'Ramesh Kumar',
    artisanId: '2',
    category: 'Pottery',
    rating: 4.9,
    currentPrice: 1800,
    originalPrice: 2200,
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=400',
    inStock: true,
    stockQuantity: 15,
    attributes: {
      'Set': 'Set of 4 cups'
    }
  },
  {
    id: 'c3',
    name: 'Wooden Jewelry Box',
    artisanName: 'Arjun Patel',
    artisanId: '4',
    category: 'Wood Carving',
    rating: 4.7,
    currentPrice: 3200,
    originalPrice: 3800,
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1590059345200-e220e87d1dfc?auto=format&fit=crop&q=80&w=400',
    inStock: true,
    stockQuantity: 30,
    attributes: {
      'Finish': 'Natural Teak'
    }
  }
];

export const AI_TOOLS: AiTool[] = [
  {
    id: 'storytelling',
    title: 'AI Storytelling',
    description: 'Craft compelling artisan biographies and heritage descriptions.',
    category: 'Content Creation',
    icon: 'Brain'
  },
  {
    id: 'image-description',
    title: 'Image-to-Description',
    description: 'Instant, authentic product listings with AI-powered descriptions.',
    category: 'Smart Listings',
    icon: 'Camera'
  },
  {
    id: 'video',
    title: 'Auto Video Creation',
    description: 'Generate engaging social media content and promotional videos.',
    category: 'Marketing',
    icon: 'Video'
  },
  {
    id: 'gov-schemes',
    title: 'Government Schemes',
    description: 'Smart navigation through grants, welfare schemes, and artisan ID registrations.',
    category: 'Compliance',
    icon: 'FileText'
  },
  {
    id: 'virtual-museum',
    title: 'Virtual Museum',
    description: 'Experience endangered craft traditions through AI-restored digital archives and 3D galleries.',
    category: 'Preservation',
    icon: 'Landmark'
  }
];
