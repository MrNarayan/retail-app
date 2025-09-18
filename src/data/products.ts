import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    category: 'Electronics',
    stock: 15,
    rating: 4.5,
    reviews: 128
  },
  {
    id: '2',
    name: 'Premium Cotton T-Shirt',
    description: 'Comfortable 100% organic cotton t-shirt with a modern fit. Available in multiple colors and sizes.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
    category: 'Clothing',
    stock: 42,
    rating: 4.2,
    reviews: 85
  },
  {
    id: '3',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracker with heart rate monitoring, GPS, and smartphone connectivity. Water-resistant design.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    category: 'Electronics',
    stock: 8,
    rating: 4.7,
    reviews: 203
  },
  {
    id: '4',
    name: 'Leather Crossbody Bag',
    description: 'Stylish genuine leather crossbody bag with multiple compartments. Perfect for everyday use or travel.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
    category: 'Accessories',
    stock: 23,
    rating: 4.3,
    reviews: 67
  },
  {
    id: '5',
    name: 'Ceramic Coffee Mug Set',
    description: 'Set of 4 handcrafted ceramic coffee mugs with unique designs. Microwave and dishwasher safe.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500&h=500&fit=crop',
    category: 'Home & Kitchen',
    stock: 31,
    rating: 4.4,
    reviews: 94
  },
  {
    id: '6',
    name: 'Yoga Mat Premium',
    description: 'Extra thick yoga mat with excellent grip and cushioning. Made from eco-friendly materials.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=500&fit=crop',
    category: 'Sports & Outdoors',
    stock: 19,
    rating: 4.6,
    reviews: 156
  },
  {
    id: '7',
    name: 'Desk Organizer Bamboo',
    description: 'Sustainable bamboo desk organizer with multiple compartments for pens, papers, and office supplies.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500&h=500&fit=crop',
    category: 'Office Supplies',
    stock: 27,
    rating: 4.1,
    reviews: 43
  },
  {
    id: '8',
    name: 'Wireless Smartphone Charger',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices. LED indicator and overcharge protection.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1609592876482-0a16e0e7db6e?w=500&h=500&fit=crop',
    category: 'Electronics',
    stock: 35,
    rating: 4.0,
    reviews: 76
  }
];

export const categories = [
  'All',
  'Electronics',
  'Clothing',
  'Accessories',
  'Home & Kitchen',
  'Sports & Outdoors',
  'Office Supplies'
];
