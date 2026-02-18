# MicroMarket - Curated Goods for the Modern Life

A full-stack Micro Marketplace application built with React, Node.js (simulated), and a mobile-first design.

## Features

- **Authentication**: User Login and Registration with JWT simulation.
- **Product Management**: Browse, Search, and Filter products.
- **Favorites**: Add/Remove items to your wishlist.
- **Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile.
- **Modern UI**: Crafted with Tailwind CSS, Framer Motion, and Glassmorphism effects.

## Tech Stack

- **Frontend**: React, TypeScript, Wouter (Routing), Framer Motion, Lucide React
- **Styling**: Tailwind CSS, Shadcn/UI components
- **State Management**: React Context API (simulating Backend DB & Auth)
- **Design System**: Custom typography (Outfit + Plus Jakarta Sans) and color palette.

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run the Application**:
    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    Navigate to `http://localhost:5000` (or the Replit Webview URL).

## API Documentation (Simulated)

Although this is a frontend-only prototype, it simulates the following REST API endpoints internally:

### Auth
- `POST /auth/register`: Creates a new user session.
- `POST /auth/login`: Authenticates user and sets session.
- `POST /auth/logout`: Clears session.

### Products
- `GET /products`: Fetches all products with optional search query params (`?q=keyword`).
- `GET /products/:id`: Fetches a single product details.

### Favorites
- `POST /favorites/:productId`: Toggles favorite status for a logged-in user.

## Seed Data & Test Credentials

To test the application, you can use the following pre-configured accounts:

### Demo User
- **Email**: `demo@example.com`
- **Password**: `password123`

### Products
The database is pre-seeded with 10 high-quality products across categories like Audio, Electronics, Home, and Accessories.

## Mobile App

This web application is built as a Progressive Web App (PWA). To experience the mobile version:
1. Open the deployed link on your mobile device.
2. Or, use Chrome DevTools and toggle "Device Toolbar" (Ctrl+Shift+M).
3. The UI automatically adapts with a touch-friendly navigation drawer and optimized layouts.

## Deliverables Checklist
- [x] Web App (React) with Login/Register, Product Listing, Details, Favorites.
- [x] Backend Logic (Simulated via Context API).
- [x] Responsive Mobile Design.
- [x] Creative UI Element (Floating animated hero cards).
- [x] README with setup and credentials.
