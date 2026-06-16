# SoMart Authentication & Frontend Integration Guide

## ✅ Setup Complete!

Backend is running on: **http://localhost:5198**

---

## 🔐 Authentication Flow

### 1. **Register (Create Account)**

**Endpoint:** `POST /api/auth/register`

```bash
curl -X POST http://localhost:5198/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "fullName": "Ahmed Hassan"
  }'
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "fullName": "Ahmed Hassan",
    "role": "Customer"
  }
}
```

### 2. **Login**

**Endpoint:** `POST /api/auth/login`

```bash
curl -X POST http://localhost:5198/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "message": "Login successful",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "fullName": "Ahmed Hassan",
    "avatar": "https://...",
    "role": "Customer",
    "phone": "+252...",
    "address": "...",
    "bio": "..."
  }
}
```

### 3. **Logout**

**Endpoint:** `POST /api/auth/logout`

```bash
curl -X POST http://localhost:5198/api/auth/logout
```

### 4. **Get User Profile**

**Endpoint:** `GET /api/auth/user/{userId}`

```bash
curl http://localhost:5198/api/auth/user/550e8400-e29b-41d4-a716-446655440000
```

---

## 🎨 Frontend Implementation

### Authentication Files Created:

#### 1. **Auth Service** (`src/lib/auth.ts`)
- `register(email, password, fullName)` - Register new user
- `login(email, password)` - Login user
- `logout()` - Logout user
- `getUser(id)` - Fetch user profile

#### 2. **Auth Hook** (`src/hooks/useAuth.tsx`)
- `useAuth()` - React hook for auth state management
- Automatically persists user to localStorage
- Handles loading and error states

#### 3. **Updated Pages**
- **Login Page** (`src/routes/login.tsx`) - Connected to backend
- **Register Page** (`src/routes/register.tsx`) - Connected to backend
- **Navbar** (`src/components/Navbar.tsx`) - Shows user info when logged in

---

## 📱 Using Authentication in React

### Example: Login Flow

```tsx
import useAuth from '@/hooks/useAuth';
import { useNavigate } from '@tanstack/react-router';

function MyComponent() {
  const { user, isAuthenticated, login, isLoading, error } = useAuth();
  const navigate = useNavigate();
  
  const handleLogin = async (email: string, password: string) => {
    try {
      await login(email, password);
      navigate({ to: '/' }); // Redirect after login
    } catch (err) {
      console.error('Login failed:', err);
    }
  };
  
  if (isAuthenticated) {
    return <div>Welcome {user?.fullName}</div>;
  }
  
  return <LoginForm onSubmit={handleLogin} isLoading={isLoading} error={error} />;
}
```

### Example: Protected Routes

```tsx
import useAuth from '@/hooks/useAuth';
import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

function ProtectedPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate({ to: '/login' });
    }
  }, [isAuthenticated, isLoading]);
  
  if (isLoading) return <div>Loading...</div>;
  
  return <div>Protected Content</div>;
}
```

---

## 🗄️ Database Schema Updates

### Profile Table (Updated)

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(255),
  avatar VARCHAR(255),
  bio VARCHAR(500),
  phone VARCHAR(255),
  address VARCHAR(500),
  role VARCHAR(50) DEFAULT 'Customer',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## 📋 API Endpoints Summary

### Authentication Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create new account |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |
| GET | `/api/auth/user/{id}` | Get user profile |

### User Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/profiles` | Create profile |
| GET | `/api/profiles/{id}` | Get profile |
| PUT | `/api/profiles/{id}` | Update profile |
| DELETE | `/api/profiles/{id}` | Delete profile |
| GET | `/api/profiles/role/{role}` | Get users by role |
| POST | `/api/profiles/{id}/make-seller` | Upgrade to seller |
| POST | `/api/profiles/{id}/make-admin` | Upgrade to admin |

### Other Key Endpoints
| Resource | Methods | Endpoints |
|----------|---------|-----------|
| Products | GET, POST, PUT | `/api/products`, `/api/products/{id}` |
| Cart | POST, GET, DELETE | `/api/cart/add`, `/api/cart/user/{userId}` |
| Orders | POST, GET, PUT | `/api/orders`, `/api/orders/{id}` |
| Wishlist | POST, GET, DELETE | `/api/wishlist/add`, `/api/wishlist/user/{userId}` |
| Reviews | POST, GET, PUT, DELETE | `/api/reviews`, `/api/reviews/{id}` |
| Categories | GET, POST, PUT, DELETE | `/api/categories`, `/api/categories/{id}` |
| Stores | GET, POST, PUT, DELETE | `/api/stores`, `/api/stores/{id}` |

---

## 🔄 State Management with useAuth

The `useAuth` hook returns:

```tsx
{
  // State
  user: User | null,           // Current logged-in user
  isLoading: boolean,          // Loading state
  isAuthenticated: boolean,    // Whether user is logged in
  error: string | null,        // Error message
  
  // Methods
  register: (email, password, fullName?) => Promise<User>,
  login: (email, password) => Promise<User>,
  logout: () => Promise<void>
}
```

---

## 💾 Local Storage

User data is automatically saved to localStorage:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "email": "user@example.com",
  "fullName": "Ahmed Hassan",
  "avatar": "https://...",
  "role": "Customer",
  "phone": "+252...",
  "address": "...",
  "bio": "..."
}
```

---

## 🧪 Testing the Authentication

### 1. Register a New User

Go to: **http://localhost:3000/register**

Fill in:
- Full Name: "Ahmed Hassan"
- Email: "ahmed@example.com"
- Password: "password123"

Click "Create account"

### 2. Login

Go to: **http://localhost:3000/login**

Fill in:
- Email: "ahmed@example.com"
- Password: "password123"

Click "Sign in"

### 3. Check User in Navbar

After login, you should see your name in the navbar with a user dropdown menu.

---

## 🔒 Security Notes

### Current Implementation:
✅ Passwords are hashed using SHA256
✅ User data stored in localStorage
✅ Backend validates email/password

### Future Improvements:
⚠️ Add JWT tokens for better security
⚠️ Implement refresh tokens
⚠️ Add email verification
⚠️ Add password reset functionality
⚠️ Implement rate limiting on auth endpoints
⚠️ Add two-factor authentication

---

## 🚀 Next Steps

1. **Test Login/Register Flow**
   - Navigate to `/login` and `/register`
   - Create an account and verify it works

2. **Create Products**
   - Use the admin panel to add products
   - Products will appear on the homepage

3. **Shopping Cart**
   - Add products to cart
   - Cart persists across navigation

4. **Orders**
   - Create orders from cart items
   - Track order status

5. **Seller Features**
   - Upgrade user to seller
   - Create a store
   - Add products to store

---

## 📞 API Testing with cURL

### Register
```bash
curl -X POST http://localhost:5198/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!",
    "fullName": "Test User"
  }'
```

### Login
```bash
curl -X POST http://localhost:5198/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!"
  }'
```

### Get User
```bash
curl http://localhost:5198/api/auth/user/550e8400-e29b-41d4-a716-446655440000
```

---

## 📊 Backend Status

✅ **Server:** Running on http://localhost:5198
✅ **Database:** PostgreSQL (Neon) connected
✅ **Migrations:** Applied successfully
✅ **Controllers:** All 8 controllers working

Controllers:
- AuthController ✅
- ProfilesController ✅
- StoresController ✅
- CategoriesController ✅
- ProductsController ✅
- CartController ✅
- OrdersController ✅
- WishlistController ✅
- ReviewsController ✅

---

## 🐛 Troubleshooting

### Login shows error "Invalid email or password"
- Make sure email and password are correct
- Check that the backend is running on http://localhost:5198
- Check browser console for more details

### Cannot register
- Email might already be registered
- Make sure to accept the terms and conditions
- Check backend is running

### User data not persisting
- Check localStorage in browser DevTools
- Make sure cookies are enabled
- Check for CORS errors in console

---

**Last Updated:** May 13, 2026
**Version:** 1.0.0