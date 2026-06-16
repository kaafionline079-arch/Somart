import { supabase } from './supabase';
import type {
  Product,
  Store,
  Order,
  CartItem,
  Wishlist,
  Review,
  Profile,
} from '../../Backend/types';

// ============================================================================
// PRODUCTS API
// ============================================================================

export async function createProduct(
  storeId: string,
  categoryId: string,
  productData: {
    name: string;
    slug: string;
    description?: string;
    price: number;
    compareAtPrice?: number;
    stock: number;
    images: string[];
  }
) {
  const { data, error } = await supabase.rpc('create_product', {
    p_store_id: storeId,
    p_category_id: categoryId,
    p_name: productData.name,
    p_slug: productData.slug,
    p_description: productData.description,
    p_price: productData.price,
    p_compare_at_price: productData.compareAtPrice,
    p_stock: productData.stock,
    p_images: productData.images,
  });

  if (error) throw error;
  return data as Product;
}

export async function updateProduct(
  productId: string,
  updates: {
    name?: string;
    description?: string;
    price?: number;
    stock?: number;
    status?: 'draft' | 'active' | 'archived';
  }
) {
  const { data, error } = await supabase.rpc('update_product', {
    p_product_id: productId,
    p_name: updates.name,
    p_description: updates.description,
    p_price: updates.price,
    p_stock: updates.stock,
    p_status: updates.status,
  });

  if (error) throw error;
  return data as Product;
}

export async function publishProduct(productId: string) {
  const { data, error } = await supabase.rpc('publish_product', {
    p_product_id: productId,
  });

  if (error) throw error;
  return data as Product;
}

export async function getStoreProducts(storeId: string) {
  const { data, error } = await supabase.rpc('get_store_products', {
    p_store_id: storeId,
  });

  if (error) throw error;
  return data as Product[];
}

export async function getTopProducts(limit: number = 10) {
  const { data, error } = await supabase.rpc('get_top_products', {
    p_limit: limit,
  });

  if (error) throw error;
  return data;
}

export async function getProduct(productId: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', productId)
    .single();

  if (error) throw error;
  return data as Product;
}

export async function getActiveProducts(limit: number = 20, offset: number = 0) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('status', 'active')
    .range(offset, offset + limit - 1)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Product[];
}

// ============================================================================
// CART API
// ============================================================================

export async function addToCart(userId: string, productId: string, quantity: number = 1) {
  const { data, error } = await supabase.rpc('add_to_cart', {
    p_user_id: userId,
    p_product_id: productId,
    p_quantity: quantity,
  });

  if (error) throw error;
  return data as CartItem;
}

export async function updateCartItem(userId: string, productId: string, quantity: number) {
  const { data, error } = await supabase.rpc('update_cart_item', {
    p_user_id: userId,
    p_product_id: productId,
    p_quantity: quantity,
  });

  if (error) throw error;
  return data as CartItem;
}

export async function removeFromCart(userId: string, productId: string) {
  const { data, error } = await supabase.rpc('remove_from_cart', {
    p_user_id: userId,
    p_product_id: productId,
  });

  if (error) throw error;
  return data;
}

export async function getUserCart(userId: string) {
  const { data, error } = await supabase.rpc('get_user_cart', {
    p_user_id: userId,
  });

  if (error) throw error;
  return data;
}

export async function clearCart(userId: string) {
  const { data, error } = await supabase.rpc('clear_cart', {
    p_user_id: userId,
  });

  if (error) throw error;
  return data;
}

// ============================================================================
// WISHLIST API
// ============================================================================

export async function addToWishlist(userId: string, productId: string) {
  const { data, error } = await supabase.rpc('add_to_wishlist', {
    p_user_id: userId,
    p_product_id: productId,
  });

  if (error) throw error;
  return data as Wishlist;
}

export async function removeFromWishlist(userId: string, productId: string) {
  const { data, error } = await supabase.rpc('remove_from_wishlist', {
    p_user_id: userId,
    p_product_id: productId,
  });

  if (error) throw error;
  return data;
}

export async function getUserWishlist(userId: string) {
  const { data, error } = await supabase.rpc('get_user_wishlist', {
    p_user_id: userId,
  });

  if (error) throw error;
  return data;
}

export async function isInWishlist(userId: string, productId: string) {
  const { data, error } = await supabase.rpc('is_in_wishlist', {
    p_user_id: userId,
    p_product_id: productId,
  });

  if (error) throw error;
  return data as boolean;
}

// ============================================================================
// ORDERS API
// ============================================================================

export async function createOrder(
  buyerId: string,
  total: number,
  shippingAddress: Record<string, any>,
  paymentMethod: string
) {
  const { data, error } = await supabase.rpc('create_order', {
    p_buyer_id: buyerId,
    p_total: total,
    p_shipping_address: shippingAddress,
    p_payment_method: paymentMethod,
  });

  if (error) throw error;
  return data as Order;
}

export async function updateOrderStatus(orderId: string, status: string) {
  const { data, error } = await supabase.rpc('update_order_status', {
    p_order_id: orderId,
    p_status: status,
  });

  if (error) throw error;
  return data as Order;
}

export async function addOrderItem(
  orderId: string,
  productId: string,
  storeId: string,
  quantity: number,
  unitPrice: number
) {
  const { data, error } = await supabase.rpc('add_order_item', {
    p_order_id: orderId,
    p_product_id: productId,
    p_store_id: storeId,
    p_quantity: quantity,
    p_unit_price: unitPrice,
  });

  if (error) throw error;
  return data;
}

export async function getOrderDetails(orderId: string) {
  const { data, error } = await supabase.rpc('get_order_details', {
    p_order_id: orderId,
  });

  if (error) throw error;
  return data;
}

export async function getUserOrders(userId: string) {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('buyer_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Order[];
}

// ============================================================================
// STORES API
// ============================================================================

export async function createStore(
  ownerId: string,
  storeData: {
    name: string;
    slug: string;
    description?: string;
    category?: string;
  }
) {
  const { data, error } = await supabase.rpc('create_store', {
    p_owner_id: ownerId,
    p_name: storeData.name,
    p_slug: storeData.slug,
    p_description: storeData.description,
    p_category: storeData.category,
  });

  if (error) throw error;
  return data as Store;
}

export async function updateStore(
  storeId: string,
  updates: {
    name?: string;
    description?: string;
    logoUrl?: string;
    bannerUrl?: string;
  }
) {
  const { data, error } = await supabase.rpc('update_store', {
    p_store_id: storeId,
    p_name: updates.name,
    p_description: updates.description,
    p_logo_url: updates.logoUrl,
    p_banner_url: updates.bannerUrl,
  });

  if (error) throw error;
  return data as Store;
}

export async function getStoreDetails(storeId: string) {
  const { data, error } = await supabase.rpc('get_store_details', {
    p_store_id: storeId,
  });

  if (error) throw error;
  return data;
}

export async function getAllStores() {
  const { data, error } = await supabase
    .from('stores')
    .select('*')
    .eq('verified', true)
    .order('rating', { ascending: false });

  if (error) throw error;
  return data as Store[];
}

// ============================================================================
// REVIEWS API
// ============================================================================

export async function addReview(
  productId: string,
  userId: string,
  rating: number,
  comment?: string
) {
  const { data, error } = await supabase.rpc('add_review', {
    p_product_id: productId,
    p_user_id: userId,
    p_rating: rating,
    p_comment: comment,
  });

  if (error) throw error;
  return data as Review;
}

export async function getProductReviews(productId: string) {
  const { data, error } = await supabase.rpc('get_product_reviews', {
    p_product_id: productId,
  });

  if (error) throw error;
  return data as Review[];
}

export async function deleteReview(reviewId: string) {
  const { data, error } = await supabase.rpc('delete_review', {
    p_review_id: reviewId,
  });

  if (error) throw error;
  return data;
}

// ============================================================================
// PROFILE API
// ============================================================================

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) throw error;
  return data as Profile;
}

export async function updateProfile(userId: string, updates: Partial<Profile>) {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data as Profile;
}

export async function createProfile(userId: string, profileData: Partial<Profile>) {
  const { data, error } = await supabase
    .from('profiles')
    .insert({ id: userId, ...profileData })
    .select()
    .single();

  if (error) throw error;
  return data as Profile;
}

// ============================================================================
// ANALYTICS API
// ============================================================================

export async function getSellerAnalytics(sellerId: string) {
  const { data, error } = await supabase.rpc('get_seller_analytics', {
    p_seller_id: sellerId,
  });

  if (error) throw error;
  return data;
}

export async function getAdminAnalytics() {
  const { data, error } = await supabase.rpc('get_admin_analytics');

  if (error) throw error;
  return data;
}

export async function getDailyRevenue(days: number = 30) {
  const { data, error } = await supabase.rpc('get_daily_revenue', {
    p_days: days,
  });

  if (error) throw error;
  return data;
}

// ============================================================================
// CATEGORIES API
// ============================================================================

export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  if (error) throw error;
  return data;
}

export async function getCategory(categoryId: string) {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('id', categoryId)
    .single();

  if (error) throw error;
  return data;
}
