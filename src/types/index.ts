// Export all types from Backend
export type {
  AppRole,
  ProductStatus,
  OrderStatus,
  NotificationType,
  SubscriptionPlan,
  Profile,
  UserRole,
  Store,
  Category,
  Product,
  Order,
  OrderItem,
  CartItem,
  Wishlist,
  Review,
  Notification,
  Subscription,
  Payout,
} from '../../Backend/types';

// Frontend-specific types

export interface User {
  id: string;
  email: string;
  user_metadata?: Record<string, any>;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: Error | null;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ApiError {
  code: string;
  message: string;
  status: number;
}

export interface CartWithProducts {
  items: (CartItem & { product: Product })[];
  total: number;
  count: number;
}

export interface OrderWithItems {
  order: Order;
  items: OrderItem[];
  total: number;
}

export interface SellerDashboard {
  totalProducts: number;
  totalRevenue: number;
  totalOrders: number;
  averageRating: number;
  recentOrders: Order[];
  topProducts: Product[];
}

export interface AdminDashboard {
  totalUsers: number;
  totalSellers: number;
  totalProducts: number;
  totalRevenue: number;
  totalOrders: number;
  pendingOrders: number;
}
