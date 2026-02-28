# 🍽️ Clutchin

**AI-powered personalized meal delivery platform** — connecting customers with local kitchens through smart meal recommendations based on health goals, dietary preferences, and allergies.

---

## ✨ Overview

Clutchin is a full-stack meal delivery web application built with **Next.js 15** and **TypeScript**. It serves four distinct user roles — **customers**, **kitchen owners**, **delivery partners**, and **platform admins** — each with their own dedicated dashboard. The platform uses AI-driven recommendations to suggest meals perfectly matched to individual dietary needs.

## 🚀 Key Features

### For Customers
- 🔍 **Smart Search** — Search meals by name, cuisine, or ingredients
- 🧠 **AI Meal Recommendations** — Personalized suggestions based on health goals & allergies
- 📅 **Meal Planner** — Plan weekly meals with nutritional tracking
- 🛒 **Cart & Ordering** — Browse menus, add to cart, and place orders
- 🌎 **Multi-Cuisine Support** — Indian, Italian, Chinese, Mexican, Thai, American & more
- 🏷️ **Dietary Filters** — Veg, vegan, gluten-free, spicy, high-protein, and other tags

### For Kitchen Owners
- 📋 View and manage incoming orders
- 🍳 Update order status (preparing → ready)
- 📊 Track kitchen-specific performance metrics
- 🗂️ Manage menu items and inventory

### For Delivery Partners
- 📦 View assigned orders for delivery
- 🔄 Update order/delivery status in real-time
- 💰 Track earnings and performance metrics

### For Platform Admins
- 🏢 Manage all kitchens, users, and orders platform-wide
- 📈 Platform-wide analytics and reporting (powered by Recharts)
- 💳 Commission and payment management
- ⚙️ System configuration and settings

## 🔐 Authentication & Security

- **Email/password login** with bcrypt password hashing
- **Phone number + OTP** verification
- **JWT token-based** session management
- **Role-based access control** (customer, kitchen, delivery, admin)
- **Route protection middleware** for secure API endpoints
- **Parameterized queries** preventing SQL injection

## 🛠️ Tech Stack

| Layer         | Technology                                                    |
| ------------- | ------------------------------------------------------------- |
| **Framework** | [Next.js 15](https://nextjs.org/) (App Router)               |
| **Language**  | [TypeScript](https://www.typescriptlang.org/)                 |
| **UI**        | [React 18](https://react.dev/) + [Radix UI](https://radix-ui.com/) (50+ components) |
| **Styling**   | [Tailwind CSS](https://tailwindcss.com/) + tailwindcss-animate |
| **Charts**    | [Recharts](https://recharts.org/)                             |
| **Database**  | [Neon PostgreSQL](https://neon.tech/) (serverless)            |
| **Auth**      | bcryptjs + JWT                                                |
| **Forms**     | React Hook Form + Zod validation                              |
| **Icons**     | [Lucide React](https://lucide.dev/)                           |
| **Theming**   | next-themes (dark/light mode support)                         |

## 📁 Project Structure

```
clutchin-main/
├── app/                      # Next.js App Router pages & API routes
│   ├── page.tsx              # Landing page (hero, cuisines, featured meals)
│   ├── layout.tsx            # Root layout
│   ├── login/                # Login page
│   ├── register/             # Registration page
│   ├── menu/                 # Browse menu
│   ├── meal-planner/         # Weekly meal planning
│   ├── admin/                # Admin panel dashboard
│   ├── kitchen-dashboard/    # Kitchen owner dashboard
│   ├── delivery-dashboard/   # Delivery partner dashboard
│   └── api/                  # Backend API routes
│       ├── auth/             #   Authentication endpoints
│       ├── admin/            #   Admin management endpoints
│       ├── kitchen/          #   Kitchen management endpoints
│       ├── delivery/         #   Delivery management endpoints
│       ├── meals/            #   Meal CRUD endpoints
│       ├── orders/           #   Order management endpoints
│       └── kitchens/         #   Kitchen listing endpoints
├── components/               # Reusable React components
│   ├── ui/                   #   50+ Radix-based UI primitives
│   ├── auth/                 #   Auth forms (login, OTP)
│   ├── dashboard.tsx         #   Dashboard component
│   ├── meal-recommendations.tsx  #   AI meal suggestions
│   ├── onboarding-flow.tsx   #   User onboarding
│   └── user-profile-card.tsx #   User profile display
├── hooks/                    # Custom React hooks
├── lib/                      # Utilities & database layer
│   ├── database.ts           #   Database schema & queries
│   ├── db.ts                 #   Neon DB connection & helpers
│   └── utils.ts              #   General utilities
├── types/                    # TypeScript type definitions
├── styles/                   # Global styles
├── public/                   # Static assets
├── seed-data.sql             # Sample data for development
└── tailwind.config.ts        # Tailwind CSS configuration
```

## 🏁 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** or **pnpm**
- A [Neon](https://neon.tech/) PostgreSQL database (or any compatible PostgreSQL instance)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/clutchin.git
cd clutchin

# 2. Install dependencies
npm install

# 3. Set up environment variables
#    Create a .env.local file with your database connection string:
#    DATABASE_URL=your_neon_database_url
#    JWT_SECRET=your_jwt_secret

# 4. Seed the database (optional — loads sample data)
#    Run the contents of seed-data.sql against your database

# 5. Start the development server
npm run dev
```

The app will be running at **http://localhost:3000**.

### Available Scripts

| Command         | Description                    |
| --------------- | ------------------------------ |
| `npm run dev`   | Start development server       |
| `npm run build` | Create production build         |
| `npm run start` | Start production server         |
| `npm run lint`  | Run ESLint                      |

### Test Accounts (from seed data)

| Role     | Email              | Password   |
| -------- | ------------------ | ---------- |
| Customer | customer@test.com  | `password` |
| Kitchen  | kitchen@test.com   | `password` |
| Delivery | delivery@test.com  | `password` |
| Admin    | admin@test.com     | `password` |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private. All rights reserved.

---

<p align="center">Made with ❤️ by the Clutchin team</p>
