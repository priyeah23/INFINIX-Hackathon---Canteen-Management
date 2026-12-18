🌐 **Live Website:** https://zesty-flan-f2c1b5.netlify.app/

# 🍽️ QRAVE – Canteen Pre-Order & Queue Management System

### Skip the Queue, Chase The Crave!

Qrave is a smart, web-based **Canteen Pre-Order and Queue Management System** designed to reduce waiting time and improve food ordering experiences in university canteens.

It allows students to browse digital menus, place orders in advance, receive unique order tokens, get smart queue recommendations, and track their orders. Canteen staff can manage incoming orders, update food availability, monitor preparation progress, and handle order pickups through a dedicated dashboard.

Developed for **INFINIX 26 – Hackathon**, Qrave aims to transform traditional college canteens into smarter, faster, and more organised food service environments.

---

## 📌 Problem Statement

Students often spend considerable time waiting in long queues at university canteens, especially during peak hours. This leads to wasted break time, overcrowding, and inefficient order management.

The challenge is to develop a platform that enables students to browse menus, place orders in advance, receive unique token numbers, and track order status while allowing canteen staff to manage incoming orders efficiently.

## 💡 Our Solution

Qrave provides a unified digital platform connecting students and canteen staff through an organised pre-ordering and queue management system.

Instead of waiting in physical queues to place orders, students can:

- Browse available food items through a digital menu.
- Select food items and add them to their cart.
- Place orders in advance.
- Receive automatically generated order tokens.
- Get intelligent queue recommendations.
- Track order preparation and pickup status.
- Collect orders using QR-based token verification.

Canteen staff can manage orders, monitor preparation progress, update menu availability, and view sales information through a dedicated dashboard.

---

## ✨ Key Features

### 👨‍🎓 1. Student Portal

A user-friendly interface that allows students to manage their food orders.

- Student registration and login.
- Digital food menu with images and prices.
- Search and filter food items.
- Vegetarian food identification.
- Add-to-cart functionality.
- Pre-order food items.
- Automatic token generation.
- Order status tracking.
- Previous order history.
- One-tap reorder functionality.

### 🚦 2. Smart Queue Guidance & Live Tracking

An intelligent queue management feature that helps students identify the most suitable queue.

- Displays four different queues.
- Shows the number of people waiting in each queue.
- Estimates waiting time.
- Compares queue lengths and preparation speeds.
- Recommends the best queue to join.
- Provides live queue simulation.
- Displays comparative queue load through graphical charts.
- Tracks individual order progress.

### 🍱 3. Dual Canteen Lane Management

Qrave divides canteen operations into two dedicated lanes to improve order distribution.

| Lane | Counter | Food Categories |
|---|---|---|
| Lane A | Main Canteen – Food Counter | Cooked meals, dosas, rice, noodles and combos |
| Lane B | Express Pickup Counter | Snacks, tea, coffee and juice |

This separation helps organise orders based on food categories and pickup counters.

### 💰 4. Budget-Based Food Recommendations

Helps students discover food options according to their available budget.

- Adjustable budget selection.
- Displays matching food items.
- Suggests affordable food combinations.
- Helps students make budget-friendly choices.

### 🍽️ 5. Smart Combos

Provides predefined food combinations for convenient ordering.

- Breakfast Combo.
- Snacks Combo.
- Lunch Combo.
- Automatic counter routing.
- Special combo discounts.

### 🤖 6. BiteBot AI – Food Recommendation Assistant

An AI-based food recommendation interface designed to help students decide what to eat.

Students can explore suggestions based on:

- Budget.
- Food preferences.
- Quick pickup options.
- Meal combinations.
- Food categories.

Example suggestions:
- Best vegetarian combo under ₹100.
- Quickest express pickup.
- Best snack and drink combination.

### 👨‍💼 7. Staff & Admin Dashboard

A dedicated dashboard for canteen staff to manage daily operations.

**Order Management**
- View incoming orders.
- Manage pending orders.
- Update orders to preparing status.
- Mark orders as ready for pickup.
- Verify and collect completed orders.

**Order Urgency Monitoring**

Orders are categorised based on waiting time:

| Waiting Time | Status |
|---|---|
| 0–4 minutes | On Track |
| 5–8 minutes | Attention |
| 9+ minutes | Urgent / Delayed |

**Menu & Stock Management**
- Update food prices.
- Monitor food availability.
- Mark items as in stock or sold out.
- Manage today's special food items.
- Update menu information.

**Sales Analytics**
- Most-moving food items.
- Live sales counts.
- Revenue monitoring.
- Graphical sales representation.

### 📱 8. QR-Based Order Verification

Provides an organised order collection process.

- Unique QR code associated with order tokens.
- Staff-side QR scanning and token verification interface.
- Order verification before collection.
- Helps prevent duplicate order collection.

### 📺 9. QRAVE Counter TV

A dedicated display interface for canteen counters.

- Displays orders currently being prepared.
- Displays orders ready for pickup.
- Shows order token numbers.
- Displays counter and queue information.
- Provides a centralised view of order progress.

### 💳 10. Digital Payment Interface

Provides payment options within the ordering workflow.

- Campus Wallet interface.
- Mock UPI payment interface.
- Payment selection during checkout.

---

## 🔄 How Qrave Works

The system follows a simple ordering workflow:

1. **Student Login:** Students register or log in to access the student portal.
2. **Browse Menu:** Students explore available food items, prices, combos, and recommendations.
3. **Add to Cart:** Students select their preferred food items and add them to the cart.
4. **Place Order:** Students confirm their order and proceed through the payment interface.
5. **Generate Token:** The system generates a unique order token with QR-based identification.
6. **Queue Recommendation:** Students can view queue information and receive a recommendation.
7. **Order Preparation:** Canteen staff receive the order and update its preparation status.
8. **Order Ready:** Students can check when their orders are ready for pickup.
9. **QR Verification:** Staff verify the order token before handing over the food.

---

## 🛠️ Technology Stack

### Frontend Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Structures the website and its different sections. |
| CSS3 | Styling, layouts, animations and responsive design. |
| JavaScript | Interactive features, cart operations, order handling and dynamic updates. |

### Backend Technologies

The following technologies are suitable for implementing the server-side version of Qrave:

| Technology | Purpose |
|---|---|
| Node.js | Server-side JavaScript runtime. |
| Express.js | Backend API development and request handling. |
| REST API | Communication between frontend and backend. |

### Database

| Technology | Purpose |
|---|---|
| MongoDB | Storing student details, menu information and order records. |

### AI & Smart Technologies

| Technology | Purpose |
|---|---|
| AI-based Recommendation System | Suggesting food items and combos based on budget and preferences. |
| Generative AI API | Can power conversational food recommendations in BiteBot AI. |
| QR Code Technology | Generating and verifying unique order tokens. |
| Queue Management Logic | Comparing queue lengths and estimating waiting times. |

### Development & Deployment Tools

| Tool | Purpose |
|---|---|
| VS Code | Development environment. |
| Git | Version control. |
| GitHub | Source code management and collaboration. |
| Netlify | Website deployment and hosting. |

**Implementation Note:** HTML5, CSS3, JavaScript and Netlify are identified from the deployed project context. Node.js, Express.js, MongoDB and external AI APIs are potential technologies for the corresponding backend and AI integrations; their actual integration should not be claimed unless present in the project source code.

---

## 🖥️ System Modules

| Module | Description |
|---|---|
| Student Authentication | Registration and login |
| Digital Menu | Food browsing and filtering |
| Cart Management | Adding and managing selected items |
| Order Management | Placing and processing orders |
| Token Generation | Unique order identification |
| Queue Management | Monitoring and recommending queues |
| Order Tracking | Tracking preparation and pickup status |
| QR Verification | Verifying orders during collection |
| Staff Dashboard | Managing canteen operations |
| Stock Management | Updating availability and prices |
| Sales Analytics | Monitoring sales and popular items |
| Counter TV | Displaying order progress |
| BiteBot AI | Food recommendation assistance |

---

## 🎯 Expected Impact

Qrave aims to make university canteen operations more efficient and convenient.

- **Reduced Waiting Time:** Students can order before reaching the counter.
- **Better Queue Distribution:** Queue recommendations help distribute students across available queues.
- **Improved Efficiency:** Staff can manage incoming orders through a centralised dashboard.
- **Better Food Accessibility:** Digital menus make food discovery easier.
- **Organised Pickup:** Unique tokens and QR verification simplify order collection.
- **Improved Student Experience:** Students can spend less time waiting and more time on their academic activities.

---

## 🏆 Hackathon Details

| Details | Information |
|---|---|
| Event | INFINIX 26 – Hackathon |
| Project Name | QRAVE |
| Problem Category | Canteen Pre-Order & Queue Management |
| Project Type | Web Application |

---

## 👥 Team Members

Developed by:

| S.No | Team Member |
|---|---|
| 1 | Priyadharshini N |
| 2 | Leepaakshi S |
| 3 | Vaishnavi Prakashraja |

---

## 🌐 Live Demo

Experience Qrave:

**https://zesty-flan-f2c1b5.netlify.app/**

---

### 🍽️ QRAVE – Skip the Queue, Chase The Crave!

*Making campus dining smarter, faster, and more convenient.*
