// Example Components - Copy & Adapt for Your Use Case

import { useAuth } from '@/lib/hooks';
import { useProducts, useCart, useAddToCart } from '@/lib/hooks';
import type { Product } from '@/types';

/**
 * Example 1: Product List Component
 * Fetches and displays active products from database
 */
export function ProductListExample() {
  const { data: products, isLoading, error } = useProducts(20, 0);

  if (isLoading) return <div className="p-4">Loading products...</div>;
  if (error) return <div className="p-4 text-red-600">Error loading products</div>;

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {products?.map((product) => (
        <div key={product.id} className="border rounded-lg p-4">
          <img 
            src={product.images?.[0] || '/placeholder.jpg'} 
            alt={product.name}
            className="w-full h-40 object-cover rounded mb-2"
          />
          <h3 className="font-bold">{product.name}</h3>
          <p className="text-gray-600">${product.price}</p>
          <div className="flex justify-between mt-2">
            <span className="text-yellow-500">⭐ {product.rating}</span>
            <span className="text-gray-500">({product.reviews_count})</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Example 2: Shopping Cart Component
 * Shows user's cart items with ability to add/remove
 */
export function ShoppingCartExample() {
  const { user } = useAuth();
  const { data: cart, isLoading } = useCart(user?.id || null);
  const { mutate: removeFromCart, isPending } = useCart(user?.id || null);

  if (!user) {
    return <div className="p-4">Please log in to view your cart</div>;
  }

  if (isLoading) return <div className="p-4">Loading cart...</div>;

  const total = cart?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Shopping Cart</h2>
      
      {!cart || cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.cart_item_id} className="flex justify-between items-center border-b py-4">
              <div>
                <h3 className="font-bold">{item.product_name}</h3>
                <p className="text-gray-600">${item.price} x {item.quantity}</p>
              </div>
              <button
                onClick={() => removeFromCart([user.id, item.product_id])}
                disabled={isPending}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="mt-4 text-2xl font-bold">
            Total: ${total.toFixed(2)}
          </div>
        </>
      )}
    </div>
  );
}

/**
 * Example 3: Add to Cart Button Component
 * Button that adds product to cart when clicked
 */
export function AddToCartButtonExample({ product }: { product: Product }) {
  const { user } = useAuth();
  const { mutate: addToCart, isPending } = useAddToCart(user?.id || null);

  if (!user) {
    return <div className="text-gray-600 text-sm">Sign in to add to cart</div>;
  }

  const handleAddToCart = () => {
    addToCart([user.id, product.id, 1]);
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={isPending || product.stock === 0}
      className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
    >
      {isPending ? 'Adding...' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
    </button>
  );
}

/**
 * Example 4: User Profile Component
 * Displays and allows editing of user profile
 */
export function UserProfileExample() {
  const { user } = useAuth();
  
  if (!user) {
    return <div className="p-4">Please log in to view profile</div>;
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>
      <div className="space-y-2">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>User ID:</strong> {user.id}</p>
        <p><strong>Last Login:</strong> {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
}

/**
 * Example 5: Authentication Component
 * Simple sign in/sign up form
 */
export function AuthenticationExample() {
  const { user, isLoading, login, logout } = useAuth();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await login(email, password);
    if (error) {
      alert('Login failed: ' + error.message);
    }
  };

  if (isLoading) {
    return <div className="p-4">Loading...</div>;
  }

  if (user) {
    return (
      <div className="p-4">
        <p>Welcome, {user.email}</p>
        <button
          onClick={logout}
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleLogin} className="p-4 max-w-md mx-auto space-y-4">
      <h2 className="text-2xl font-bold">Sign In</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-3 py-2 border rounded"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-3 py-2 border rounded"
        required
      />
      <button
        type="submit"
        className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Sign In
      </button>
    </form>
  );
}

/**
 * Example 6: Product Reviews Component
 * Shows reviews and allows adding new ones
 */
export function ProductReviewsExample({ productId }: { productId: string }) {
  const { user } = useAuth();
  const { data: reviews, isLoading } = useProductReviews(productId);
  const { mutate: addReview, isPending } = useAddReview();
  const [rating, setRating] = React.useState(5);
  const [comment, setComment] = React.useState('');

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert('Please log in to leave a review');
      return;
    }
    addReview([productId, user.id, rating, comment]);
    setComment('');
  };

  if (isLoading) return <div className="p-4">Loading reviews...</div>;

  return (
    <div className="p-4 space-y-4">
      <h3 className="text-xl font-bold">Reviews ({reviews?.length || 0})</h3>

      {reviews?.map((review) => (
        <div key={review.id} className="border-b pb-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-bold">{review.username}</p>
              <p className="text-yellow-500">{'⭐'.repeat(review.rating)}</p>
              <p className="text-gray-600">{review.comment}</p>
            </div>
          </div>
        </div>
      ))}

      {user && (
        <form onSubmit={handleSubmitReview} className="space-y-3 border-t pt-4">
          <h4 className="font-bold">Leave a Review</h4>
          <div>
            <label className="block text-sm mb-1">Rating</label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full px-3 py-2 border rounded"
            >
              {[1, 2, 3, 4, 5].map((r) => (
                <option key={r} value={r}>{r} Stars</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Comment</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              className="w-full px-3 py-2 border rounded"
              rows={3}
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {isPending ? 'Posting...' : 'Post Review'}
          </button>
        </form>
      )}
    </div>
  );
}

// Import React if needed
import * as React from 'react';
import { useProductReviews, useAddReview } from '@/lib/hooks';
