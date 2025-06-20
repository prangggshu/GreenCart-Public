
# GreenCart

GreenCart is a modern, minimal grocery delivery web application built with **React.js**. The platform allows users to browse, search, add groceries to their cart, and order with a seamless user experience.

---

## 🚀 Main Features

### 👤 **User-Side Features**

1️⃣ **Browse & Filter Products**

* Products and categories are stored as data in `assets/`.
* The Home page dynamically renders products by category.
* Users can search products with a search input tied to global `searchQuery` state.

2️⃣ **Add to Cart / Remove from Cart**

* `AppContext.js` holds the cart state and provides functions like:

  * `addToCart(itemId)`
  * `removeFromCart(itemId)`
  * `getCartCount()`
* The cart updates in real-time across all components.

3️⃣ **Cart Page**

* Displays all items added with:

  * Item name
  * Quantity controls
  * Price calculation
  * Total summary

4️⃣ **Global State Management**

* Implemented using **React Context API**
* `context/AppContext.js` manages:

  * Cart items
  * Search query
  * User login status (placeholder for future auth)

5️⃣ **Navigation**

* Uses **React Router DOM**
* Routes:

  * `/` → Home
  * `/cart` → Cart page
  * `/login` → Login (UI placeholder)

6️⃣ **UI & Notifications**

* Minimal, clean design with custom CSS
* **React Hot Toast** shows success/error messages (e.g., when adding to cart)

7️⃣ **User Orders & Address Management**

* Place orders (COD / Stripe)
* Manage delivery address
* View past orders

---

### 🛍️ **Seller Dashboard Features**

* ✅ Add new products (with multiple images)
* ✅ View and manage product listings
* ✅ Update product stock (inStock / out of stock)
* ✅ View all orders placed for their products
* ✅ Seller authentication (login, logout, check auth status)

---

### ⚡ **General**

* Clean and responsive UI
* Notifications using **React Hot Toast**
* Global state management with **React Context API**
* RESTful API design
* Backend secured with **JWT authentication**

---


# 🛠 Tech Stack

## 📌 Frontend

* **React 19** — Frontend library for building user interfaces.
* **React Router DOM 7** — Client-side routing.
* **React Hot Toast** — Toast notifications for feedback.
* **Tailwind CSS 4** — Utility-first CSS framework for styling.
* **Axios** — HTTP client for API requests.
* **Vite 6** — Fast build tool and development server.
* **ESLint** — Linting tool for code quality.

## 📌 Backend

* **Node.js** — Runtime environment for executing server-side code.
* **Express 5** — Web framework for building APIs.
* **Mongoose 8** — MongoDB object modeling for Node.js.
* **JWT (jsonwebtoken)** — Authentication with JSON Web Tokens.
* **bcryptjs** — Password hashing.
* **Multer** — Middleware for handling `multipart/form-data` (file uploads).
* **Cloudinary** — Image and file storage service.
* **Stripe** — Payment processing.
* **dotenv** — Loads environment variables.
* **cookie-parser** — Parses cookies attached to client requests.
* **CORS** — Enables Cross-Origin Resource Sharing.
* **Nodemon** — Automatically restarts the server during development.

---

Sure! Here’s a clean, **best-practice Demo section format** you can use in your `README.md`. It highlights a live link (if any), local setup instructions, and visuals like screenshots or GIFs.

---

## 🎥 Demo

👉 **Live Demo:**
[🌐 View GreenCart Live](https://greencart-olive-kappa.vercel.app/)

---

👉 **Local Demo:**
Follow the [Installation](#-installation) section and run the app locally:

* Frontend: [http://localhost:4000](http://localhost:4000)
* Backend: [http://localhost:5174](http://localhost:5174)

---

👉 **Screenshots / GIFs:**

|           🛍️ Home Page            |           🛒 Cart Page           |          👤 Seller Dashboard        |
| :------------------------------:   | :------------------------------: | :----------------------------------: |
| ![alt text](image.png)             | ![alt text](image-1.png)         | ![alt text](image-2.png)             |
| ![alt text](image-7.png)           | ![alt text](image-5.png)         | ![alt text](image-3.png)             |
| ![alt text](image-8.png)           | ![alt text](image-6.png)         | ![alt text](image-4.png)             |

---

# 📌 API Reference

### 🔔 Stripe Webhook

```http
POST /stripe
```

| Parameter | Type               | Description                  |
| --------- | ------------------ | ---------------------------- |
| Body      | `application/json` | Stripe webhook event payload |

---

### 👤 User Routes

#### Register User

```http
POST /api/user/register
```

| Body                        | Type     | Description           |
| --------------------------- | -------- | --------------------- |
| `name`, `email`, `password` | `string` | Required user details |

#### Login User

```http
POST /api/user/login
```

| Body                | Type     | Description      |
| ------------------- | -------- | ---------------- |
| `email`, `password` | `string` | User credentials |

#### Check Auth

```http
GET /api/user/is-auth
```

| Header          | Type     | Description     |
| --------------- | -------- | --------------- |
| `Cookie: token` | `string` | User auth token |

#### Logout

```http
GET /api/user/logout
```

---

### 🛍️ Seller Routes

#### Login Seller

```http
POST /api/seller/login
```

| Body                | Type     | Description        |
| ------------------- | -------- | ------------------ |
| `email`, `password` | `string` | Seller credentials |

#### Check Seller Auth

```http
GET /api/seller/is-auth
```

| Header          | Type     | Description       |
| --------------- | -------- | ----------------- |
| `Cookie: token` | `string` | Seller auth token |

#### Logout Seller

```http
GET /api/seller/logout
```

---

### 📦 Product Routes

#### Add Product

```http
POST /api/product/add
```

| Body                 | Type                  | Description    |
| -------------------- | --------------------- | -------------- |
| `images`             | `multipart/form-data` | Product images |
| other product fields | `varied`              | Product data   |

#### List Products

```http
GET /api/product/list
```

#### Get Product By ID

```http
GET /api/product/id
```

| Query | Type     | Description |
| ----- | -------- | ----------- |
| `id`  | `string` | Product ID  |

#### Change Stock

```http
POST /api/product/stock
```

| Body          | Type               | Description              |
| ------------- | ------------------ | ------------------------ |
| `id`, `stock` | `string`, `number` | Product ID and new stock |

---

### 🛒 Cart Routes

#### Update Cart

```http
POST /api/cart/update
```

| Body        | Type    | Description             |
| ----------- | ------- | ----------------------- |
| `cartItems` | `array` | Items to update in cart |

---

### 🏠 Address Routes

#### Add Address

```http
POST /api/address/add
```

| Body             | Type     | Description          |
| ---------------- | -------- | -------------------- |
| `address fields` | `object` | User address details |

#### Get Address

```http
GET /api/address/get
```

---

### 📑 Order Routes

#### Place COD Order

```http
POST /api/order/cod
```

| Body            | Type     | Description        |
| --------------- | -------- | ------------------ |
| `order details` | `object` | Order data for COD |

#### Place Stripe Order

```http
POST /api/order/stripe
```

| Body            | Type     | Description           |
| --------------- | -------- | --------------------- |
| `order details` | `object` | Order data for Stripe |

#### Get User Orders

```http
GET /api/order/user
```

#### Get All Seller Orders

```http
GET /api/order/seller
```

---

# ⚙️ Environment Variables

## 📌 Server Environment Variables

Create a `.env` file in your `server/` directory with the following variables:

```env
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/yourdbname

# Admin Credentials
SELLER_EMAIL=admin@demo.com
SELLER_PASSWORD=your_admin_password_here

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Stripe
STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key
STRIPE_SECRET_KEY=sk_test_your_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

```

## 📌 Client Environment Variables
Create a `.env` file in your `client/` directory with the following variables:

```env
VITE_CURRENCY = '₹'
VITE_BACKEND_URL = "http://localhost:4000"
```

---

✅ **Tip:**

* Never commit your `.env` file to version control.
* Use `.env.example` in your repo to show required keys without real values.




---

## 📂 Client Folder Structure

```
client/
├── node_modules/
├── public/
│   ├── favicon.svg
│   └── favicon2.svg
├── src/
│   ├── assets/                   # Static data, images, icons
│   ├── components/               # Reusable UI components
│   │   ├── BestSeller.jsx
│   │   ├── BottomBaner.jsx
│   │   ├── Categories.jsx
│   │   ├── Footer.jsx
│   │   ├── Loading.jsx
│   │   ├── Login.jsx
│   │   ├── MainBanner.jsx
│   │   ├── Navbar.jsx
│   │   ├── Newsletter.jsx
│   │   ├── ProductCard.jsx
│   │   └── seller/
│   │       └── SellerLogin.jsx
│   ├── context/                  # React Context for global state
│   │   └── AppContext.jsx
│   ├── pages/                    # Route-level components
│   │   ├── AddAddress.jsx
│   │   ├── AllProducts.jsx
│   │   ├── Cart.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── MyOrders.jsx
│   │   ├── ProductCategory.jsx
│   │   ├── ProductDetails.jsx
│   │   └── seller/
│   │       ├── AddProduct.jsx
│   │       ├── Orders.jsx
│   │       ├── ProductList.jsx
│   │       └── SellerLayout.jsx
│   ├── App.jsx                    # Main app component
│   ├── index.css                  # Global styles
│   └── main.jsx                   # Entry point
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── vercel.json
└── vite.config.js
```

---

✅ **Explanation**

* `components/`: Shared UI components (with a `seller/` subfolder for seller-specific components)
* `pages/`: Full-page components mapped to routes (with `seller/` subfolder for seller pages)
* `context/`: App-wide state using React Context API
* `assets/`: Images, icons, static data


---

## 📂 Server Folder Structure

```
server/
├── configs/                     # Configuration files
│   ├── cloudinary.js             # Cloudinary setup
│   ├── db.js                     # MongoDB connection
│   └── multer.js                 # Multer config for file uploads
│
├── controllers/                  # Route logic/controllers
│   ├── addressController.js
│   ├── cartController.js
│   ├── orderController.js
│   ├── productController.js
│   ├── sellerController.js
│   └── userController.js
│
├── middlewares/                  # Custom middlewares
│   ├── authSeller.js             # Protect seller routes
│   └── authUser.js               # Protect user routes
│
├── models/                       # Mongoose models
│   ├── Address.js
│   ├── Order.js
│   ├── Product.js
│   └── User.js
│
├── routes/                       # Route definitions
│   ├── addressRoute.js
│   ├── cartRoute.js
│   ├── orderRoutes.js
│   ├── productRoute.js
│   ├── sellerRoute.js
│   └── userRoute.js
│
├── node_modules/
├── .env                           # Environment variables (not committed)
├── package.json
├── package-lock.json
├── server.js                      # Entry point for Express server
└── vercel.json                    # Vercel deployment config
```

---

✅ **Explanation**

* `configs/`: All config files for DB, storage, uploads.
* `controllers/`: Logic for each entity (user, seller, product, etc).
* `middlewares/`: Auth checks for user & seller.
* `models/`: DB models (Mongoose schemas).
* `routes/`: All API route definitions.

---





#⚙️ Installation

You can try out **GreenCart** locally by following these steps:

```bash
git clone https://github.com/prangggshu/GreenCart-Public.git
cd GreenCart-Public
```
#### In Terminal One
```bash
cd client
npm install
npm run dev
```
#### In Terminal Two
```bash
cd server
npm install
npm run server
```

➡ App will run at: [http://localhost:5174](http://localhost:5174)

---

### 🌟 Features to explore in the demo:

* 🛍 Browse products and categories
* 🔍 Search for products
* ➕ Add/remove items from cart
* 🛒 View cart and price summary
* 📦 Place COD or Stripe orders (mock)
* 👤 Seller: Add products, update stock, view orders

---

> 💡 *Optionally, you can host it on platforms like Vercel or Netlify for live sharing.*

### Live Hosted Demo Link
GreenCart : [https://greencart-olive-kappa.vercel.app/](https://greencart-olive-kappa.vercel.app/)

# Acknowledgements

 - [GreatStack](https://greatstack.dev/)

