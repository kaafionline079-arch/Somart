import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useState } from 'react';
import { supabase, getCurrentUser, signIn, signUp, signOut } from './supabase';
import * as api from './api';

// ============================================================================
// AUTH HOOKS
// ============================================================================

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getCurrentUser().then(({ user }) => {
      setUser(user);
      setIsLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription?.unsubscribe();
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const result = await signIn(email, password);
      if (!result.error) {
        setUser(result.data.user);
      }
      return result;
    },
    []
  );

  const register = useCallback(
    async (email: string, password: string) => {
      const result = await signUp(email, password);
      if (!result.error) {
        setUser(result.data.user);
      }
      return result;
    },
    []
  );

  const logout = useCallback(async () => {
    await signOut();
    setUser(null);
  }, []);

  return { user, isLoading, login, register, logout };
}

// ============================================================================
// PRODUCTS HOOKS
// ============================================================================

export function useProducts(limit: number = 20, offset: number = 0) {
  return useQuery({
    queryKey: ['products', limit, offset],
    queryFn: () => api.getActiveProducts(limit, offset),
  });
}

export function useProduct(productId: string) {
  return useQuery({
    queryKey: ['product', productId],
    queryFn: () => api.getProduct(productId),
    enabled: !!productId,
  });
}

export function useTopProducts(limit: number = 10) {
  return useQuery({
    queryKey: ['top-products', limit],
    queryFn: () => api.getTopProducts(limit),
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof api.createProduct>) =>
      api.createProduct(...params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof api.updateProduct>) =>
      api.updateProduct(...params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

// ============================================================================
// CART HOOKS
// ============================================================================

export function useCart(userId: string | null) {
  return useQuery({
    queryKey: ['cart', userId],
    queryFn: () => (userId ? api.getUserCart(userId) : null),
    enabled: !!userId,
  });
}

export function useAddToCart(userId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof api.addToCart>) =>
      api.addToCart(...params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart', userId] });
    },
  });
}

export function useRemoveFromCart(userId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof api.removeFromCart>) =>
      api.removeFromCart(...params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart', userId] });
    },
  });
}

export function useUpdateCartItem(userId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof api.updateCartItem>) =>
      api.updateCartItem(...params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart', userId] });
    },
  });
}

export function useClearCart(userId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => (userId ? api.clearCart(userId) : null),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart', userId] });
    },
  });
}

// ============================================================================
// WISHLIST HOOKS
// ============================================================================

export function useWishlist(userId: string | null) {
  return useQuery({
    queryKey: ['wishlist', userId],
    queryFn: () => (userId ? api.getUserWishlist(userId) : null),
    enabled: !!userId,
  });
}

export function useAddToWishlist(userId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof api.addToWishlist>) =>
      api.addToWishlist(...params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist', userId] });
    },
  });
}

export function useRemoveFromWishlist(userId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof api.removeFromWishlist>) =>
      api.removeFromWishlist(...params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist', userId] });
    },
  });
}

export function useIsInWishlist(userId: string | null, productId: string | null) {
  return useQuery({
    queryKey: ['is-in-wishlist', userId, productId],
    queryFn: () => (userId && productId ? api.isInWishlist(userId, productId) : false),
    enabled: !!userId && !!productId,
  });
}

// ============================================================================
// ORDERS HOOKS
// ============================================================================

export function useUserOrders(userId: string | null) {
  return useQuery({
    queryKey: ['orders', userId],
    queryFn: () => (userId ? api.getUserOrders(userId) : null),
    enabled: !!userId,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof api.createOrder>) =>
      api.createOrder(...params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useOrderDetails(orderId: string | null) {
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: () => (orderId ? api.getOrderDetails(orderId) : null),
    enabled: !!orderId,
  });
}

// ============================================================================
// STORES HOOKS
// ============================================================================

export function useStores() {
  return useQuery({
    queryKey: ['stores'],
    queryFn: api.getAllStores,
  });
}

export function useStoreDetails(storeId: string | null) {
  return useQuery({
    queryKey: ['store', storeId],
    queryFn: () => (storeId ? api.getStoreDetails(storeId) : null),
    enabled: !!storeId,
  });
}

export function useCreateStore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof api.createStore>) =>
      api.createStore(...params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stores'] });
    },
  });
}

// ============================================================================
// REVIEWS HOOKS
// ============================================================================

export function useProductReviews(productId: string | null) {
  return useQuery({
    queryKey: ['reviews', productId],
    queryFn: () => (productId ? api.getProductReviews(productId) : []),
    enabled: !!productId,
  });
}

export function useAddReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof api.addReview>) =>
      api.addReview(...params),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['reviews', variables[0]] });
    },
  });
}

// ============================================================================
// PROFILE HOOKS
// ============================================================================

export function useProfile(userId: string | null) {
  return useQuery({
    queryKey: ['profile', userId],
    queryFn: () => (userId ? api.getProfile(userId) : null),
    enabled: !!userId,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof api.updateProfile>) =>
      api.updateProfile(...params),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['profile', variables[0]] });
    },
  });
}

// ============================================================================
// ANALYTICS HOOKS
// ============================================================================

export function useSellerAnalytics(sellerId: string | null) {
  return useQuery({
    queryKey: ['seller-analytics', sellerId],
    queryFn: () => (sellerId ? api.getSellerAnalytics(sellerId) : null),
    enabled: !!sellerId,
  });
}

export function useAdminAnalytics() {
  return useQuery({
    queryKey: ['admin-analytics'],
    queryFn: api.getAdminAnalytics,
  });
}

export function useDailyRevenue(days: number = 30) {
  return useQuery({
    queryKey: ['daily-revenue', days],
    queryFn: () => api.getDailyRevenue(days),
  });
}

// ============================================================================
// CATEGORIES HOOKS
// ============================================================================

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: api.getCategories,
  });
}
