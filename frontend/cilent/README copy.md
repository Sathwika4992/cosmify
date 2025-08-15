# 🌸 Cosmify

Cosmify is a full-stack e-commerce platform designed for cosmetics and beauty products.  
It offers a smooth shopping experience with a React-based frontend and a backend API for product management, cart functionality, and checkout.

---

## 🚀 Features
- **Product Browsing** – View and search cosmetics with detailed descriptions.
- **Shopping Cart** – Add, update, and remove products.
- **Checkout Process** – Secure and simple order placement.
- **Responsive Design** – Optimized for all devices.
- **Backend API** – Handles product data, user authentication, and orders.

---

## 🛠 Tech Stack
**Frontend:** React, React Router, Bootstrap/Tailwind CSS  
**Backend:** Node.js, Express.js  
**Database:** MongoDB (Mongoose ODM)  
**Version Control:** Git & GitHub

---

## 📂 Project Structure

```
Cosmify/
├── client/                  # Frontend React app
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── assets/           # Images, icons, etc.
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components (Home, Product, Cart)
│   │   ├── services/         # API calls
│   │   ├── App.js            # Main app file
│   │   └── index.js          # Entry point
│   └── package.json
│
├── server/                  # Backend API
│   ├── config/               # DB connection and environment config
│   ├── controllers/          # Business logic for routes
│   ├── models/               # Mongoose schemas
│   ├── routes/               # API route definitions
│   ├── middleware/           # Authentication & error handling
│   ├── server.js             # Server entry point
│   └── package.json
│
├── .gitignore                # Ignore node_modules and env files
├── README.md                 # Project documentation
└── package.json              # Root package file (if using concurrently)
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/Cosmify.git
cd Cosmify
```

### 2️⃣ Install Dependencies
**Frontend:**
```bash
cd client
npm install
```

**Backend:**
```bash
cd ../server
npm install
```

### 3️⃣ Configure Environment Variables
Create a `.env` file in `server/` with:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4️⃣ Run the Project
**Run frontend & backend together**:
```bash
npm run dev
```
(Requires `concurrently` if set up in root package.json)

**Run separately**:
```bash
cd client
npm start

cd ../server
npm run server
```

---

## 📸 Screenshots
_Add your app screenshots here._

---

## 📜 License
This project is licensed under the MIT License.
