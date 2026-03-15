# 🎉 CelebrateEasy — Vendor Discovery Platform for Small Celebrations

A full-stack MERN application to discover and book local vendors for birthdays, anniversaries, baby showers, house parties, and all small celebrations.

---

## 📁 Project Structure

```
celebrateeasy/
├── backend/                  # Node.js + Express + MongoDB API
│   ├── config/
│   │   ├── db.js             # MongoDB connection
│   │   └── seed.js           # Database seeder with sample data
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── vendorController.js
│   │   ├── bookingController.js
│   │   ├── reviewController.js
│   │   └── bundleController.js
│   ├── middleware/
│   │   └── auth.js           # JWT protect + role authorize
│   ├── models/
│   │   ├── User.js
│   │   ├── Vendor.js
│   │   ├── Booking.js
│   │   ├── Review.js
│   │   └── Bundle.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── vendors.js
│   │   ├── bookings.js
│   │   ├── reviews.js
│   │   ├── categories.js
│   │   └── bundles.js
│   ├── server.js             # Express app entry point
│   ├── .env.example          # Environment variables template
│   └── package.json
│
└── frontend/                 # React + Vite + Tailwind CSS
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── Navbar.jsx
    │   │   │   ├── Footer.jsx
    │   │   │   ├── Spinner.jsx
    │   │   │   └── StarRating.jsx
    │   │   ├── vendor/
    │   │   │   ├── VendorCard.jsx
    │   │   │   └── AIVendorSuggestions.jsx
    │   │   └── event/
    │   │       ├── BundleCard.jsx
    │   │       └── EventChecklist.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── hooks/
    │   │   ├── useVendors.js
    │   │   └── useBookings.js
    │   ├── pages/
    │   │   ├── HomePage.jsx          # Hero + search + featured
    │   │   ├── VendorsPage.jsx       # Browse + filter vendors
    │   │   ├── VendorDetailPage.jsx  # Vendor profile + packages
    │   │   ├── BundlesPage.jsx       # Party bundles
    │   │   ├── ThemesPage.jsx        # Pinterest-style themes
    │   │   ├── BookingPage.jsx       # Booking form
    │   │   ├── DashboardPage.jsx     # Customer dashboard
    │   │   ├── VendorDashboardPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   └── RegisterPage.jsx
    │   ├── services/
    │   │   └── api.js                # Axios instance
    │   ├── utils/
    │   │   └── helpers.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm or yarn

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### 2. Seed the Database (optional but recommended)

```bash
cd backend
node config/seed.js
```

This creates sample vendors, customers, and bundles with realistic data.

**Demo accounts created:**
| Role     | Email                        | Password  |
|----------|------------------------------|-----------|
| Customer | rahul@user.com               | user123   |
| Vendor   | priya@vendor.com             | vendor123 |
| Admin    | admin@celebrateeasy.com      | admin123  |

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit: **http://localhost:5173**

---

## 🔧 Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/celebrateeasy
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=30d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint                    | Description          | Auth    |
|--------|-----------------------------|----------------------|---------|
| POST   | /api/auth/register          | Register user        | Public  |
| POST   | /api/auth/login             | Login                | Public  |
| GET    | /api/auth/me                | Get current user     | Token   |
| PUT    | /api/auth/profile           | Update profile       | Token   |
| POST   | /api/auth/wishlist/:vendorId| Toggle wishlist      | Token   |

### Vendors
| Method | Endpoint            | Description               | Auth         |
|--------|---------------------|---------------------------|--------------|
| GET    | /api/vendors        | List vendors (filterable) | Public       |
| GET    | /api/vendors/:id    | Get single vendor         | Public       |
| GET    | /api/vendors/featured| Featured vendors         | Public       |
| GET    | /api/vendors/cities | Cities with counts        | Public       |
| POST   | /api/vendors        | Create vendor profile     | Vendor/Admin |
| PUT    | /api/vendors/me     | Update my vendor profile  | Vendor/Admin |

**Query params for GET /api/vendors:**
`city`, `category`, `eventType`, `minPrice`, `maxPrice`, `rating`, `search`, `sort`, `page`, `limit`, `featured`

### Bookings
| Method | Endpoint                  | Description          | Auth    |
|--------|---------------------------|----------------------|---------|
| POST   | /api/bookings             | Create booking       | Token   |
| GET    | /api/bookings/my          | My bookings          | Token   |
| GET    | /api/bookings/vendor      | Vendor bookings      | Vendor  |
| PUT    | /api/bookings/:id/status  | Update status        | Vendor  |
| PUT    | /api/bookings/:id/cancel  | Cancel booking       | Token   |

### Reviews
| Method | Endpoint              | Description        | Auth   |
|--------|-----------------------|--------------------|--------|
| POST   | /api/reviews/:vendorId| Create review      | Token  |
| GET    | /api/reviews/:vendorId| Get vendor reviews | Public |

### Bundles
| Method | Endpoint        | Description   | Auth   |
|--------|-----------------|---------------|--------|
| GET    | /api/bundles    | List bundles  | Public |
| GET    | /api/bundles/:id| Single bundle | Public |

---

## 🎯 Features Implemented

### Customer Side
- 🔍 **Advanced vendor discovery** — filter by city, category, event type, price range, rating
- 📍 **Location-based search** — hyperlocal vendor discovery
- 🎨 **Theme inspiration board** — Pinterest-style theme gallery (12 themes)
- 📦 **Party bundles** — curated multi-vendor packages with discounts
- 📋 **Booking system** — complete booking flow with package selection
- ⭐ **Reviews & ratings** — verified review system
- ✅ **Event checklist** — interactive planning checklist
- 🤖 **AI suggestions** — smart vendor picks based on budget, event, guests
- ❤️ **Wishlist** — save favorite vendors

### Vendor Side
- 🏪 **Vendor profiles** — full business profile with packages, images, reviews
- 📊 **Vendor dashboard** — manage bookings (confirm/decline/complete)
- 💰 **Revenue tracking** — completed booking revenue
- 💬 **WhatsApp integration** — direct WhatsApp chat button

### Platform
- 🔐 **JWT authentication** — secure token-based auth
- 👥 **Role-based access** — customer, vendor, admin roles
- 🛡️ **Rate limiting** — API abuse protection
- 📱 **Fully responsive** — mobile-first design
- 🌙 **Dark theme** — premium dark aesthetic
- ✨ **Framer Motion animations** — smooth page transitions & micro-interactions

---

## 💰 Revenue Model (as built)

1. **Vendor Subscription Plans**
   - Free — basic listing
   - Basic — ₹499/month (featured listing)
   - Premium — ₹1999/month (top placement + analytics)

2. **Commission per Booking** — 5–15% (tracked in system)

3. **Featured Vendor Ads** — `isFeatured` flag on vendor profiles

4. **Party Bundles** — platform-curated packages with margin

---

## 🛠 Tech Stack

| Layer      | Technology                           |
|------------|--------------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS         |
| Animation  | Framer Motion                        |
| State      | React Query, Context API             |
| Forms      | React Hook Form                      |
| Icons      | React Icons (Feather)                |
| HTTP       | Axios                                |
| Backend    | Node.js, Express.js                  |
| Database   | MongoDB, Mongoose                    |
| Auth       | JWT (jsonwebtoken), bcryptjs         |
| Security   | Helmet, CORS, express-rate-limit     |
| Dev        | Nodemon, Morgan                      |

---

## 📸 Pages Overview

| Page              | Route              | Description                        |
|-------------------|--------------------|------------------------------------|
| Home              | /                  | Hero, event types, featured, bundles, how it works |
| Find Vendors      | /vendors           | Browse with filters + AI suggestions |
| Vendor Detail     | /vendors/:id       | Profile, packages, reviews, booking |
| Bundles           | /bundles           | Ready-made party packages          |
| Themes            | /themes            | Pinterest-style inspiration board  |
| Book Vendor       | /book/:vendorId    | Complete booking form              |
| Customer Dashboard| /dashboard         | Bookings, wishlist, profile, checklist |
| Vendor Dashboard  | /vendor-dashboard  | Manage bookings, profile, packages |
| Login             | /login             | Authentication                     |
| Register          | /register          | Sign up as customer or vendor      |
