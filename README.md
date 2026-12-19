## Vite Node Food Delivery Application

This project is a food delivery application built using Vite and Node.js. It allows users to browse restaurants, view menus, place orders, and track their delivery status.

### Features

* User Authentication
* Restaurant Listing and Search
* Menu Browsing
* Order Placement
* Delivery Tracking
* Admin Panel (for managing restaurants, menus, and orders)

### Technologies Used

* Frontend: Vite, React.js
* Backend: Node.js, Express.js
* Database: MongoDB

### Setup Instructions

This repository uses pnpm workspaces and Turborepo to manage the applications in `apps/`.

1. Install [pnpm](https://pnpm.io/installation), then install dependencies from the repository root:

   ```bash
   pnpm install
   ```

2. Create local environment files for the applications that need them (`apps/api/.env` and `apps/web/.env`). Environment files are ignored by Git; use `.env.example` files for shared configuration templates.

3. Start the applications in development mode:

   ```bash
   pnpm dev
   ```

4. Build all workspace applications that define a build script:

   ```bash
   pnpm build
   ```

   Run the web app's lint script across the workspace with `pnpm lint`.
### Usage

1. Visit `https://food-app-frontend-g7qw.onrender.com` in your browser.
2. Create an account or login if you have an existing account.
3. Browse restaurants and menus.
4. Add items to your cart and place your order.
5. Track your order status.

### Admin Panel

A basic admin panel is included to manage restaurants, menus, and orders. The access and functionalities of the admin panel will need further implementation based on your requirements.

1. Visit `https://food-app-admin-wzfx.onrender.com` in your browser.
2. Add new product with uploading image
3. view product list
4. View Orders from customers in orders tab

### Contribution

We welcome contributions to this project! Please create a pull request with your changes.

### License

This project is licensed under the MIT License. See the `LICENSE` file for details.
