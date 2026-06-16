# Backend Integration Guide - SoMart Frontend

## 🔌 Integration Status

The Frontend has been fully integrated with the Backend infrastructure. All necessary files have been created to connect your React application with the Supabase database.

---

## 📋 What Was Created

### 1. **Supabase Client** (`src/lib/supabase.ts`)
Core Supabase initialization and authentication functions:
- `supabase` - Main client instance
- `getCurrentUser()` - Get current authenticated user
- `signIn()` - User login
- `signUp()` - User registration
- `signOut()` - User logout
- `signInWithGoogle()` - Google OAuth

### 2. **API Layer** (`src/lib/api.ts`)
Complete API functions for all backend operations:
- **Products**: Create, update, publish, get (by store, all, top)
- **Cart**: Add, update, remove, get, clear
- **Wishlist**: Add, remove, get, check if in wishlist
- **Orders**: Create, update status, add items, get details
- **Stores**: Create, update, get details, get all
- **Reviews**: Add, get by product, delete
- **Profiles**: Get, create, update
- **Analytics**: Seller, admin, daily revenue
- **Categories**: Get categories

### 3. **React Hooks** (`src/lib/hooks.ts`)
40+ custom hooks for React Query integration:
- `useAuth()` - Authentication state and methods
- `useProducts()`, `useProduct()`, `useTopProducts()` - Product queries
- `useCart()`, `useAddToCart()`, `useRemoveFromCart()` - Cart operations
- `useWishlist()`, `useAddToWishlist()` - Wishlist management
- `useUserOrders()`, `useCreateOrder()` - Order management
- `useStores()`, `useCreateStore()` - Store management
- `useProductReviews()`, `useAddReview()` - Review management
- `useProfile()`, `useUpdateProfile()` - Profile management
- `useSellerAnalytics()`, `useAdminAnalytics()` - Analytics

### 4. **Environment Configuration**
- `.env.local.example` - Template for environment variables
- `.env.setup.md` - Detailed setup instructions

---

## 🚀 Quick Start (10 minutes)

### Step 1: Install Dependencies
```bash
cd Frontend
npm install @supabase/supabase-js
```

Or if using bun:
```bash
bun add @supabase/supabase-js
```

### Step 2: Set Up Environment Variables
```bash
# Copy the example file
cp .env.local.example .env.local

# Edit .env.local and add your Supabase credentials
# VITE_SUPABASE_URL=https://your-project.supabase.co
# VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Step 3: Deploy Backend Database
1. Go to Supabase dashboard
2. Open SQL Editor
3. Copy entire contents of `Backend/COMPLETE_SCHEMA.sql`
4. Paste into SQL Editor
5. Click "Run"
6. Wait for completion

### Step 4: Start Development Server
```bash
npm run dev
```

### Step 5: Test Connection
```typescript
// In any component
import { useAuth } from '@/lib/hooks';

function MyComponent() {
  const { user, isLoading, login } = useAuth();

  if (isLoading) return <div>Loading...</div>;
  if (user) return <div>Welcome, {user.email}</div>;
  
  return <button onClick={() => login('test@example.com', 'password')}>
    Sign In
  </button>;
}
```

---

## 📖 Usage Examples

### Example 1: Get Products
```typescript
import { useProducts } from '@/lib/hooks';

export function ProductList() {
  const { data: products, isLoading } = useProducts(20, 0);

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {products?.map(product => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}
```

### Example 2: Add to Cart
```typescript
import { useAuth } from '@/lib/hooks';
import { useAddToCart } from '@/lib/hooks';

export function ProductCard({ productId }: { productId: string }) {
  const { user } = useAuth();
  const { mutate: addToCart } = useAddToCart(user?.id || null);

  return (
    <button 
      onClick={() => addToCart([user!.id, productId, 1])}
      disabled={!user}
    >
      Add to Cart
    </button>
  );
}
```

### Example 3: Get User Cart
```typescript
import { useAuth } from '@/lib/hooks';
import { useCart } from '@/lib/hooks';

export function ShoppingCart() {
  const { user } = useAuth();
  const { data: cart, isLoading } = useCart(user?.id || null);

  if (isLoading) return <div>Loading cart...</div>;

  return (
    <div>
      <h2>Shopping Cart ({cart?.length || 0} items)</h2>
      {cart?.map(item => (
        <div key={item.product_id}>
          <h3>{item.product_name}</h3>
          <p>${item.price} x {item.quantity}</p>
        </div>
      ))}
    </div>
  );
}
```

### Example 4: Create Order
```typescript
import { useAuth } from '@/lib/hooks';
import { useCreateOrder } from '@/lib/hooks';

export function Checkout() {
  const { user } = useAuth();
  const { mutate: createOrder } = useCreateOrder();

  const handleCheckout = async () => {
    createOrder([
      user!.id,
      299.99,
      { city: 'Mogadishu', country: 'Somalia' },
      'card'
    ]);
  };

  return <button onClick={handleCheckout}>Place Order</button>;
}
```

### Example 5: Add Review
```typescript
import { useAddReview, useProductReviews } from '@/lib/hooks';

export function ProductReviews({ productId }: { productId: string }) {
  const { data: reviews } = useProductReviews(productId);
  const { mutate: addReview } = useAddReview();

  return (
    <div>
      <h3>Reviews ({reviews?.length || 0})</h3>
      
      {reviews?.map(review => (
        <div key={review.id}>
          <p>⭐ {review.rating}/5 - {review.username}</p>
          <p>{review.comment}</p>
        </div>
      ))}

      <button onClick={() => 
        addReview([productId, user.id, 5, 'Great product!'])
      }>
        Write Review
      </button>
    </div>
  );
}
```

---

## 🎯 Key Integration Points

### 1. Authentication
Use `useAuth()` hook to get current user and auth functions:
```typescript
const { user, isLoading, login, register, logout } = useAuth();
```

### 2. Data Fetching
Use React Query hooks for automatic caching and synchronization:
```typescript
const { data, isLoading, error } = useProducts();
```

### 3. Data Mutations
Use mutation hooks for create/update/delete operations:
```typescript
const { mutate: createProduct } = useCreateProduct();
```

### 4. Error Handling
All API calls are wrapped with error handling:
```typescript
try {
  await api.createProduct(...);
} catch (error) {
  console.error('Error:', error.message);
}
```

---

## 🔄 API Call Pattern

```typescript
// 1. Import hook
import { useProducts } from '@/lib/hooks';

// 2. Use in component
const { data, isLoading, error } = useProducts(20, 0);

// 3. Handle states
if (isLoading) return <Loader />;
if (error) return <Error message={error.message} />;

// 4. Render data
return <ProductList products={data} />;
```

---

## 📦 Available Hooks by Category

### Authentication
- `useAuth()`

### Products
- `useProducts(limit, offset)`
- `useProduct(productId)`
- `useTopProducts(limit)`
- `useCreateProduct()`
- `useUpdateProduct()`

### Cart
- `useCart(userId)`
- `useAddToCart(userId)`
- `useRemoveFromCart(userId)`
- `useUpdateCartItem(userId)`
- `useClearCart(userId)`

### Wishlist
- `useWishlist(userId)`
- `useAddToWishlist(userId)`
- `useRemoveFromWishlist(userId)`
- `useIsInWishlist(userId, productId)`

### Orders
- `useUserOrders(userId)`
- `useCreateOrder()`
- `useOrderDetails(orderId)`

### Stores
- `useStores()`
- `useStoreDetails(storeId)`
- `useCreateStore()`

### Reviews
- `useProductReviews(productId)`
- `useAddReview()`

### Profile
- `useProfile(userId)`
- `useUpdateProfile()`

### Analytics
- `useSellerAnalytics(sellerId)`
- `useAdminAnalytics()`
- `useDailyRevenue(days)`

### Categories
- `useCategories()`

---

## ✅ Checklist Before Deploying

- [ ] Created Supabase project
- [ ] Set environment variables in `.env.local`
- [ ] Installed `@supabase/supabase-js`
- [ ] Ran all Backend migrations
- [ ] Applied RLS policies
- [ ] Created server functions
- [ ] Dev server runs without errors
- [ ] Can fetch products from database
- [ ] Can authenticate users
- [ ] Can add items to cart
- [ ] Can create orders

---

## 🐛 Troubleshooting

### Issue: "supabase is not defined"
**Solution**: Check that Supabase environment variables are set in `.env.local`

### Issue: "RLS policy denied"
**Solution**: Check that migrations and policies were applied correctly in Backend/SETUP.md

### Issue: "Function not found"
**Solution**: Ensure all functions from Backend/functions/*.sql were created

### Issue: "Auth.uid() is null"
**Solution**: User is not authenticated. Ensure user logs in first

### Issue: No data returned
**Solution**: Check that records exist in database. Use Supabase dashboard to verify

---

## 📚 Additional Resources

- [Frontend API Reference](./src/lib/README.md) - Detailed API docs
- [Backend Documentation](../Backend/README.md) - Database schema & functions
- [Supabase Docs](https://supabase.com/docs) - Official documentation
- [React Query Docs](https://tanstack.com/query/latest) - Data fetching library

---

## 🚀 Next Steps

1. ✅ Install dependencies
2. ✅ Set environment variables
3. ✅ Deploy database
4. 👉 Start using hooks in your components
5. 👉 Build features with database backend
6. 👉 Test thoroughly
7. 👉 Deploy to production

---

**Ready to build amazing things with SoMart! 🎉**

For questions or issues, check the Backend documentation or Supabase support.
