# MicroMarket - Full Stack Micro Marketplace Application

A complete micro marketplace application with **Backend**, **Web**, and **Mobile** support, built as a Full Stack Developer Intern assignment.

## 📁 Project Structure

```
micromarket/
├── server/              # Node.js + Express + SQLite Backend API
│   ├── db.ts          # Database initialization
│   ├── storage.ts     # Database operations
│   ├── routes.ts      # API routes
│   ├── seed.ts        # Seed script
│   └── index.ts       # Server entry point
├── client/             # React Web Application
│   └── src/
│       ├── components/  # React components
│       ├── lib/         # API client and contexts
│       └── pages/       # Page components
├── mobile/             # React Native Mobile App
│   ├── src/
│   │   ├── screens/     # Screen components
│   │   ├── context/     # React context
│   │   └── utils/      # Utilities
│   └── App.js          # Main app component
├── shared/             # Shared schemas and types
│   └── schema.ts       # Database schema
└── README.md          # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- For mobile: Expo CLI (`npm install -g expo-cli`)

### Backend Setup

1. **Navigate to project root:**
   ```bash
   cd micromarket
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Seed the database:**
   ```bash
   npm run seed
   ```

4. **Start the backend server:**
   ```bash
   npm run dev
   ```

Backend runs on `http://localhost:5000`

### Web App Setup

The web app is integrated with the backend and runs on the same server. When you run `npm run dev`, both backend and frontend are served together.

Access the web app at: `http://localhost:5000`

### Mobile App Setup

1. **Navigate to mobile folder:**
   ```bash
   cd mobile
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file:
   ```env
   EXPO_PUBLIC_API_BASE_URL=http://localhost:5000/api
   ```
   **Note:** For physical devices, use your computer's local IP address instead of `localhost`

4. **Start Expo development server:**
   ```bash
   npm start
   ```

5. **Run on device:**
   - Scan the QR code with Expo Go app (iOS) or Camera app (Android)
   - Or press `i` for iOS simulator, `a` for Android emulator

## 🌐 Deployment

You can deploy the full-stack app (Node API + React frontend + SQLite) to any platform that runs Node and preserves files (or use a persistent volume for the DB).

### Build for production

```bash
npm run build
```

This builds the client into `dist/public` and the server into `dist/index.cjs`. Then:

```bash
# Set NODE_ENV=production (or use npm run start:prod with cross-env)
npm run start
```

The server reads `PORT` from the environment (default 5000) and serves the API at `/api` and the React app at `/`.

### Environment variables

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 5000) |
| `NODE_ENV` | Set to `production` so the server serves static files from `dist/public` |
| `DATABASE_PATH` | Optional. Path for SQLite file (default: `./database.sqlite`). Use a persistent volume path in production so data survives restarts. |
| `JWT_SECRET` | Optional. Secret for JWT signing (defaults to a dev value; **set a strong secret in production**). |

### Railway

1. Create a new project and connect your repo.
2. **Build command:** `npm install && npm run build`
3. **Start command:** `npm run start`
4. **Root directory:** (leave default)
5. **Variables:** Set `NODE_ENV=production` and `PORT` (Railway often sets PORT automatically). Optionally set `DATABASE_PATH` to a path on a mounted volume if you add one.
6. After deploy, run the seed once (Railway CLI or one-off command): `npm run seed`

### Render

1. New **Web Service**, connect repo.
2. **Build command:** `npm install && npm run build`
3. **Start command:** `npm run start`
4. **Environment:** Add `NODE_ENV=production`. Render sets `PORT` for you.
5. For persistent SQLite, add a **Disk** and set `DATABASE_PATH` to the mounted path (e.g. `/data/database.sqlite`).
6. Seed after first deploy: run `npm run seed` via Shell in the dashboard or a one-off job.

### Replit

The project includes a `.replit` file. For a full-stack deploy (not static), set **Run** to `npm run dev` (or `npm run build && npm run start` with `NODE_ENV=production`). Use Replit’s persistent storage or set `DATABASE_PATH` to a path that persists.

### Important notes

- **SQLite:** On many hosts the filesystem is ephemeral, so the database resets on redeploy unless you set `DATABASE_PATH` to a persistent volume path.
- **JWT:** Set `JWT_SECRET` in production to a long, random string.
- **API base URL:** The React app uses the same origin for API calls; for a custom domain or reverse proxy, ensure the frontend can reach `/api` on the same origin or configure your API base URL in the client.

## 📝 Test Credentials

After running the seed script:

**User 1:**
- Email: `test@example.com`
- Password: `password123`

**User 2:**
- Email: `admin@example.com`
- Password: `admin123`

## 🔌 API Endpoints

All API endpoints are prefixed with `/api`

### Authentication

#### POST `/api/auth/register`
Register a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

#### POST `/api/auth/login`
Login with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

### Products

#### GET `/api/products`
Get all products with search and pagination.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10, max: 100)
- `search` (optional): Search term for title/description

**Example:**
```
GET /api/products?page=1&limit=10&search=iphone
```

**Response:**
```json
{
  "products": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5,
    "hasNext": true,
    "hasPrev": false
  }
}
```

#### GET `/api/products/:id`
Get a single product by ID.

#### POST `/api/products`
Create a new product (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "title": "Product Name",
  "price": 99.99,
  "description": "Product description",
  "image": "https://example.com/image.jpg"
}
```

#### PUT `/api/products/:id`
Update a product (requires authentication).

#### DELETE `/api/products/:id`
Delete a product (requires authentication).

### Favorites

All favorite endpoints require authentication.

#### GET `/api/favorites`
Get user's favorite products.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### POST `/api/favorites`
Add a product to favorites.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "productId": "product_id_here"
}
```

#### DELETE `/api/favorites/:productId`
Remove a product from favorites.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### GET `/api/favorites/check/:productId`
Check if a product is favorited by the user.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

## 🔒 Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Tokens expire after 7 days.

## 🛠️ Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **SQLite** - Database (via better-sqlite3)
- **Drizzle ORM** - Database ORM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Zod** - Schema validation

### Web Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Shadcn/UI** - Component library
- **Framer Motion** - Animations
- **Wouter** - Routing

### Mobile App
- **React Native** - Mobile framework
- **Expo** - Development platform
- **React Navigation** - Navigation
- **Axios** - HTTP client
- **AsyncStorage** - Local storage

## 📦 Database Schema

### Users
- `id` (TEXT, PRIMARY KEY)
- `email` (TEXT, UNIQUE, NOT NULL)
- `password` (TEXT, NOT NULL) - Hashed with bcrypt
- `name` (TEXT, NOT NULL)
- `createdAt` (INTEGER, NOT NULL)
- `updatedAt` (INTEGER, NOT NULL)

### Products
- `id` (TEXT, PRIMARY KEY)
- `title` (TEXT, NOT NULL)
- `price` (REAL, NOT NULL)
- `description` (TEXT, NOT NULL)
- `image` (TEXT, NOT NULL)
- `createdAt` (INTEGER, NOT NULL)
- `updatedAt` (INTEGER, NOT NULL)

### Favorites
- `id` (TEXT, PRIMARY KEY)
- `userId` (TEXT, NOT NULL, FOREIGN KEY)
- `productId` (TEXT, NOT NULL, FOREIGN KEY)
- `createdAt` (INTEGER, NOT NULL)
- UNIQUE(userId, productId)

## ✨ Features

### Backend
- ✅ RESTful API with proper status codes
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Input validation with Zod
- ✅ Search and pagination
- ✅ SQLite database
- ✅ Seed script with test data

### Web App
- ✅ User authentication (Login/Register)
- ✅ Product listing with search and pagination
- ✅ Product detail pages
- ✅ Favorite/unfavorite functionality
- ✅ Responsive design
- ✅ Creative UI elements (animations, glassmorphism)

### Mobile App
- ✅ User authentication (Login/Register)
- ✅ Browse products
- ✅ View product details
- ✅ Favorite/unfavorite products
- ✅ Pull to refresh
- ✅ Native mobile UI

## 📄 License

ISC

## 🎯 Assignment Requirements Checklist

- [x] Backend (Node.js + Express) with SQLite
- [x] POST /auth/register and POST /auth/login (JWT auth)
- [x] CRUD for /products (title, price, description, image)
- [x] Search + pagination in GET /products
- [x] Add/Remove favorites
- [x] Validation, proper status codes, password hashing
- [x] Seed data (10 products, 2 users)
- [x] Web App (React) with Login/Register, Product listing, Details, Favorites
- [x] Clean responsive UI with creative elements
- [x] Mobile App (React Native) with Login, Browse, Details, Favorites
- [x] GitHub repo structure (backend/web/mobile)
- [x] README with setup steps + API details
- [x] Seed script + test credentials
# micro.market
