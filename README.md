# 🍔 Swiggy Clone

A full-featured **Swiggy food delivery app clone** built with **React 19**, **Vite**, **Redux Toolkit**, **React Router v7**, and **Tailwind CSS v4**. This project replicates the core UI and functionality of the popular Swiggy platform including restaurant browsing, food ordering, Instamart grocery delivery, Dineout table booking, and the Genie delivery service.

---

## 🚀 Live Demo

> Deployed on **Vercel** — [View Live](https://your-vercel-link.vercel.app)

---

## ✨ Features

- 🏠 **Home Page** — Landing page with hero section and service navigation
- 🍽️ **Restaurant Listing** — Browse restaurants with filters and city-based search
- 📋 **Restaurant Menu** — View full menu with categories and add-to-cart functionality
- 🔍 **Search Food** — Search for specific dishes within a restaurant
- 🛒 **Cart & Checkout** — Cart management powered by Redux and a checkout flow
- 🛍️ **Instamart** — Grocery delivery section with product listing
- 🪑 **Dineout** — Explore restaurants for dine-in with offers and filters
- 🚴 **Genie** — On-demand delivery service page
- ⚡ **Shimmer UI** — Loading skeleton screens for a polished experience

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | ^19.2.1 | UI library |
| [Vite](https://vitejs.dev/) | ^6.4.3 | Build tool & dev server |
| [React Router DOM](https://reactrouter.com/) | ^7.10.1 | Client-side routing |
| [Redux Toolkit](https://redux-toolkit.js.org/) | ^2.11.2 | Global state management |
| [React Redux](https://react-redux.js.org/) | ^9.2.0 | React bindings for Redux |
| [Tailwind CSS](https://tailwindcss.com/) | ^4.1.17 | Utility-first styling |

---

## 📁 Project Structure

```
day20/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── RestCard.jsx
│   │   ├── RestHeader.jsx
│   │   ├── RestInfo.jsx
│   │   ├── MenuCard.jsx
│   │   ├── FoodCard.jsx
│   │   ├── FoodOption.jsx
│   │   ├── DineCard.jsx
│   │   ├── DineOption.jsx
│   │   ├── GroceryCard.jsx
│   │   ├── GroceryOption.jsx
│   │   ├── CitiesSection.jsx
│   │   └── Shimmer.jsx
│   ├── pages/              # Page-level components (routes)
│   │   ├── Home.jsx
│   │   ├── SecondaryHome.jsx
│   │   ├── Restaurant.jsx
│   │   ├── RestaurantMenu.jsx
│   │   ├── Searchfood.jsx
│   │   ├── Checkout.jsx
│   │   ├── Instamart.jsx
│   │   ├── Dineout.jsx
│   │   └── Genie.jsx
│   ├── store/              # Redux store & slices
│   ├── utils/              # Helper functions & constants
│   ├── App.jsx             # Root component with routing
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles
├── index.html
├── vite.config.js
├── vercel.json             # Vercel deployment config
└── package.json
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Somnath0407/Swiggy-Clone.git

# 2. Navigate to the project directory
cd Swiggy-Clone

# 3. Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

---

## 🗺️ Routes

| Path | Page | Description |
|---|---|---|
| `/` | Home | Landing page |
| `/restaurant` | Restaurant | Browse restaurants |
| `/city/delhi/:id` | RestaurantMenu | Restaurant menu |
| `/city/delhi/:id/search` | SearchFood | Search food in restaurant |
| `/instamart` | Instamart | Grocery delivery |
| `/dineout` | Dineout | Table booking |
| `/genie` | Genie | On-demand delivery |
| `/Checkout` | Checkout | Cart & checkout |

---

## 🚀 Deployment

This project is configured for **Vercel** deployment via `vercel.json`. Simply push to your connected GitHub repository and Vercel will auto-deploy.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgements

- Inspired by [Swiggy](https://www.swiggy.com/)
- Built as a learning project to practice React, Redux, and modern frontend tooling
