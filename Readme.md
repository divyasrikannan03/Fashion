🛍️ Myntra-Inspired E-Commerce Website (Frontend)

A production-style, multi-page e-commerce frontend inspired by Myntra (India), built using pure HTML, CSS, and Vanilla JavaScript.
The project focuses on real-world frontend architecture, not a demo or single-page toy app.

🔗 Live Preview

Open index.html directly in the browser (no backend required)

🧱 Tech Stack

HTML5 – Semantic structure

CSS3 – Flexbox, Grid, responsive layouts

JavaScript (ES6+) – State management, DOM manipulation

No frameworks

No libraries

No backend

📂 Project Structure
shop/
│
├── index.html        # Home page (hero + featured products)
├── products.html     # Product listing (Men / Women / Kids)
├── product.html      # Product detail page
├── cart.html         # Cart page
├── checkout.html     # Checkout page
│
├── css/
│   └── style.css     # Global styling
│
├── js/
│   ├── data.js       # Product data (45 products)
│   ├── main.js       # Product rendering + filtering
│   ├── product.js    # Product detail logic
│   ├── cart.js       # Cart rendering
│   ├── state.js      # Centralized cart state (localStorage)
│   └── utils.js      # Price formatting & calculations
│
└── README.md

✨ Features
🏠 Home Page

Hero banner

Category navigation (Men / Women / Kids)

Featured products section

🛒 Product Listing

Category-based filtering via URL params

Responsive product grid

Search by product name

Indian currency (₹)

👕 Product Details

Dedicated product page

Large product image

Price and description

Add to Cart functionality

🧺 Cart

Persistent cart using localStorage

Quantity increment / decrement

Remove items

Dynamic totals

💳 Checkout

Order summary

GST calculation (18%)

Shipping logic:

Free shipping above ₹999

₹99 otherwise

Order confirmation

💰 Pricing Logic

Currency: Indian Rupees (₹)

GST: 18%

Shipping:

₹0 if subtotal > ₹999

₹99 otherwise

🧠 Architecture Highlights

Centralized cart state (state.js)

No inline JavaScript

Event delegation (no inline onclick)

Defensive UI (image fallbacks)

Modular JS files per responsibility

Multi-page navigation (not SPA)

🖼️ Images

Uses static Unsplash CDN image URLs

No random image APIs

Ensures consistent clothing visuals

Works on file:// (local execution)

🚀 How to Run Locally

Clone the repository

git clone https://github.com/your-username/myntra-clone-frontend.git


Open index.html in any modern browser

No server or installation required

🎯 Why This Project Matters

This project demonstrates:

Real-world frontend problem solving

Clean separation of concerns

Practical JavaScript state management

UI/UX decisions aligned with production apps

It is not a tutorial clone.
It is built to be explained in interviews.

📌 Possible Enhancements

Wishlist feature

Product ratings & reviews

Sorting (price, popularity)

Authentication flow

Backend integration (future)

👤 Author

Divi
Frontend Developer
India 🇮🇳

📄 License

This project is for educational and portfolio purposes only.