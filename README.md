# Ecommerce Website

A full-stack eCommerce web application built with the MERN stack (MongoDB, Express, React, Node.js).

## Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Axios** for API requests
- **React Toastify** for notifications
- **Stripe React** for payment integration
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **Nodemailer** for email notifications
- **Stripe** for payment processing
- **Multer** for image uploads

## Features

### User Features
- User registration and login
- Browse products by category
- Product search and filtering (price, rating, category)
- View product details with reviews
- Add to cart and manage cart
- Wishlist functionality
- Checkout with address and payment simulation
- Order history
- Profile management with saved addresses

### Admin Features
- Admin dashboard with stats
- Add, update, delete products
- Manage users (promote/demote roles)
- View all orders
- Update order status
- Manage coupons/discounts

### Additional Features
- Dark mode toggle
- Responsive mobile-first design
- Toast notifications
- Loading states
- Coupon/discount system
- Email order confirmations
- Pagination

## Project Structure

```
Ecommerce-website/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── api/           # Axios instance
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux store & slices
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
│
├── server/                 # Node.js backend
│   ├── config/            # DB & Cloudinary config
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Auth, error, validation, upload
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── utils/             # Helpers (token, email)
│   ├── uploads/           # Uploaded images
│   ├── server.js          # Entry point
│   ├── seeder.js          # Demo data seeder
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd Ecommerce-website
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   cp .env.example .env
   # Edit .env with your MongoDB URI, JWT secret, etc.
   npm run seed   # Optional: seed demo data
   npm run dev    # Start server with nodemon
   ```

3. **Setup Frontend**
   ```bash
   cd ../client
   npm install
   cp .env.example .env.local
   npm run dev    # Start Vite dev server
   ```

4. **Open the app**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

### Demo Credentials
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `user123`

## Environment Variables

### Server (.env)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

# Cloudinary (optional)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key

# Nodemailer (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

CLIENT_URL=http://localhost:5173
```

### Client (.env.local)
```env
VITE_API_URL=http://localhost:5000/api
```

## API Documentation

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get user profile |
| PUT | `/api/auth/profile` | Update profile |
| POST | `/api/auth/address` | Add address |
| DELETE | `/api/auth/address/:id` | Delete address |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (with filters) |
| GET | `/api/products/featured` | Get featured products |
| GET | `/api/products/categories` | Get all categories |
| GET | `/api/products/:id` | Get single product |
| GET | `/api/products/:id/related` | Get related products |
| POST | `/api/products` | Create product (admin) |
| PUT | `/api/products/:id` | Update product (admin) |
| DELETE | `/api/products/:id` | Delete product (admin) |

### Cart
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cart` | Get cart |
| POST | `/api/cart` | Add to cart |
| PUT | `/api/cart/:id` | Update cart item |
| DELETE | `/api/cart/:id` | Remove from cart |
| DELETE | `/api/cart` | Clear cart |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create order |
| GET | `/api/orders/my-orders` | Get my orders |
| GET | `/api/orders/all` | Get all orders (admin) |
| GET | `/api/orders/:id` | Get order by ID |
| PUT | `/api/orders/:id/status` | Update order status (admin) |

### Reviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reviews/product/:productId` | Get product reviews |
| POST | `/api/reviews` | Create review |
| DELETE | `/api/reviews/:id` | Delete review (admin) |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users (admin) |
| GET | `/api/users/wishlist` | Get wishlist |
| PUT | `/api/users/wishlist/:productId` | Toggle wishlist item |
| GET | `/api/users/:id` | Get user by ID (admin) |
| PUT | `/api/users/:id` | Update user (admin) |
| DELETE | `/api/users/:id` | Delete user (admin) |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Get dashboard stats |

### Coupons
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/coupons` | Get all coupons (admin) |
| POST | `/api/coupons` | Create coupon (admin) |
| POST | `/api/coupons/validate` | Validate coupon |
| PUT | `/api/coupons/:id` | Update coupon (admin) |
| DELETE | `/api/coupons/:id` | Delete coupon (admin) |

### Payment
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/payment/stripe-key` | Get Stripe publishable key |
| POST | `/api/payment/create-payment-intent` | Create Stripe payment intent |

## Scripts

### Server
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with demo data

### Client
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Deployment

### Frontend (Vercel/Netlify)
1. Push code to GitHub
2. Connect repo to Vercel or Netlify
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variable: `VITE_API_URL=<your-backend-url>/api`

### Backend (Render/Railway)
1. Push code to GitHub
2. Connect repo to Render or Railway
3. Set start command: `node server.js`
4. Add environment variables from `.env.example`
5. Ensure MongoDB Atlas URI is used for production

## License

MIT License

