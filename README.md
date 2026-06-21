# Fast Pizza Co. 🍕

A modern, fast, and responsive web application for ordering pizza. Users can browse the menu, manage a dynamic shopping cart, automatically fetch their current location, and place orders with flexible options.

## 🚀 Features

- **Simple Authentication:** Simple entry system requiring only the user's name to unlock the menu.
- **Dynamic Menu:** Fetches live pizza data from a remote API, displaying real-time availability and prices.
- **Advanced Cart Management:** Full CRUD operations inside the cart (add, delete, and update item quantities) with instant subtotal calculations.
- **Smart Order Form:** Collects customer details (Name, Phone, and Address) before final submission.
- **GPS Geolocation Integration:** Integrated with the Geolocation API and BigDataCloud Reverse Geocoding to automatically retrieve the user's physical address.
- **Priority Orders:** Option to mark orders as "Priority" for fast-track delivery with an adjusted total price.
- **Order Status & Tracking:** Dedicated tracking page displaying simulated delivery countdowns, ordered items, ingredients, and payment summaries.

## 🛠️ Tech Stack & Tools

- **Frontend Library:** React.js (Functional components, Hooks, and Custom Hooks).
- **Routing & Data Fetching:** React Router v6 (Utilizing modern Data Loaders, Actions, and Fetchers for seamless state transitions).
- **State Management:** Redux Toolkit (Slices, Thunks for asynchronous operations, and global store management).
- **Styling:** Tailwind CSS (For a fully responsive, utility-first user interface design).
- **Build Tool:** Create React App (CRA).
