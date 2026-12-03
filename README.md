# ShopEase - Final Delivery (E-Commerce Web Prototype)

ShopEase is a single-file, client-side e-commerce web application built with semantic HTML5, Tailwind CSS, Font Awesome, and vanilla JavaScript (ES6+). It implements the complete customer and staff shopping lifecycle across Sprints 01 through 03, including catalog search and filtering, role-based access control, persistent shopping carts, checkout with tax and stock validation, customer order cancellation, staff fulfillment workflows, and live sales/inventory reporting.

## 1. Environment & System Requirements

Because ShopEase runs entirely in the browser with zero server-side build steps or external package installations, it works across Windows, macOS, and Linux.

### Required Environment

* **Web Browser:** Any modern evergreen browser supporting ES6+, `localStorage`, `sessionStorage`, and `structuredClone`:

  * Google Chrome 98+ / Microsoft Edge 98+ (Recommended)

  * Mozilla Firefox 94+

  * Apple Safari 15.4+

* **Local HTTP Server (Required for Storage Persistence):**

  * **Python 3.x** (`python -m http.server`) — *or*

  * **Node.js 18+** (`npx serve` / `npx http-server`) — *or*

  * **VS Code** with the **Live Server** extension

* **Internet Connection:** Required on initial load to fetch Tailwind CSS (`cdn.tailwindcss.com`), Font Awesome (`cdnjs.cloudflare.com`), and product placeholder imagery (`images.unsplash.com`).

> **Important Environment Note:** Serve the application over `http://localhost` rather than opening the `.html` file directly via `file://`. Many browsers isolate or restrict `localStorage` and `sessionStorage` across `file://` reloads and tabs, which will prevent cross-visit persistence and multi-tab stock checks from functioning properly.

## 2. Project Setup & Running Instructions

### Option A: Run with Python (Built-in HTTP Server)

1. Clone or download the project repository and open a terminal in the project root folder (where the main `.html` file is located).

2. Start a local HTTP server on port `8000`:

   ```
   python -m http.server 8000
   
   ```

   *(If `python` maps to Python 2 on your system, run `python3 -m http.server 8000`.)*

3. Open your browser and navigate to:

   ```
   http://localhost:8000
   
   ```

4. Click the ShopEase `.html` file if directory listing is shown (or rename the main HTML file to `index.html` to load automatically).

### Option B: Run with VS Code Live Server

1. Open the project folder in **Visual Studio Code**.

2. Install the **Live Server** extension (`ritwickdey.LiveServer`).

3. Right-click the ShopEase `.html` file in the Explorer sidebar and select **Open with Live Server**.

4. Your default browser will open `http://127.0.0.1:5500/...` automatically.

### Option C: Run with Node.js

1. Open a terminal in the project root directory.

2. Run:

   ```
   npx http-server -p 8000
   
   ```

3. Visit `http://localhost:8000` in your browser.

## 3. Demo Accounts & Role-Based Access

The application initializes with two pre-configured demo accounts. Newly registered accounts through the UI are strictly assigned the `customer` role.

| Role | Email | Password | Permissions | 
| ----- | ----- | ----- | ----- | 
| **Customer** | `customer@example.com` | `password123` | Browse catalog, manage persistent cart, save addresses, place orders, cancel `Processing` orders (`ORD-2`). | 
| **Admin (Staff)** | `admin@shopease.com` | `admin123` | All customer features plus Staff Portal: add/edit products, adjust stock, toggle visibility, advance order statuses (`ADM-2`), and view sales/stock reports (`REP-1A`, `REP-1B`). | 

## 4. Storage Architecture & Resetting Environment State

ShopEase uses browser storage to persist data across page reloads and separate visits without requiring an external relational database:

* **`localStorage` (`shopease_sprint03_state_v1`):** Stores serialized JSON for `registeredUsers` (including each user's persistent `cart` and `addresses`), `products` (stock counts, edits, visibility), and `orders` (order status, totals, and refund flags).

* **`sessionStorage` (`shopease_sprint03_session_email`):** Tracks the currently signed-in user's email so active sessions survive page refreshes while explicit **Logout** clears the session cleanly.

### How to Reset Prototype Data to Default Seed State

If you need a clean environment before running end-to-end tests or demos:

1. Open the application in your browser and press `F12` (`Cmd+Option+I` on Mac) to open **Developer Tools**.

2. Switch to the **Console** tab and run:

   ```
   localStorage.removeItem('shopease_sprint03_state_v1');
   sessionStorage.removeItem('shopease_sprint03_session_email');
   location.reload();
   
   ```

3. The application will reload with the default 5 catalog products, 2 demo accounts, empty order history, and unauthenticated **Guest User** state.

## 5. Implemented Feature Summary (Sprints 01 – 03)

* **Catalog & Filtering (`UI-1`):** Keyword search, category tabs (`Electronics`, `Clothing`, `Home & Kitchen`, `Books`), price-range filtering, sorting, and an **In Stock Only** toggle.

* **Authentication & Role Separation (`ACC-1`, `ACC-2`):** Customer registration/login, session persistence, and strict staff route protection on the Admin portal.

* **Persistent Cart & Checkout (`CART-1`, `CART-2`):** Account-linked carts in `localStorage`, live subtotal and 13% tax calculation, saved/new shipping address selection, simulated payment rollback testing, and a pre-checkout stock validation guard to prevent negative inventory.

* **Order Lifecycle & Cancellation (`ORD-1`, `ORD-2`, `ADM-2`):** Orders initialize in `Processing`. Customers can cancel their own `Processing` orders (`ORD-2`) to restore stock and record an idempotent simulated refund, while staff advance active orders strictly forward (`Processing` -> `Shipped` -> `Delivered`).

* **Sales & Inventory Reporting (`REP-1A`, `REP-1B`):** Live daily/monthly order and revenue metrics (excluding cancelled orders), Top 5 Best Sellers ranked by units sold, and Low Stock Alerts for items with `<= 5` units remaining.
