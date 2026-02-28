// PostgreSQL Database Integration
// This file contains the database schema and API functions for connecting to PostgreSQL

export interface DatabaseMeal {
  id: string
  kitchen_id: string
  name: string
  description: string
  price: number
  category: string
  image_url: string
  is_available: boolean
  preparation_time: number
  ingredients: string[]
  allergens: string[]
  nutritional_info: {
    calories: number
    protein: number
    carbs: number
    fat: number
    fiber: number
  }
  tags: string[]
  is_veg: boolean
  is_spicy: boolean
  created_at: string
  updated_at: string
}

export interface DatabaseKitchen {
  id: string
  name: string
  owner_name: string
  email: string
  phone: string
  address: string
  status: "active" | "inactive" | "pending"
  rating: number
  total_orders: number
  revenue: number
  created_at: string
  updated_at: string
}

export interface DatabaseOrder {
  id: string
  customer_id: string
  kitchen_id: string
  items: Array<{
    meal_id: string
    quantity: number
    price: number
    customizations?: string[]
  }>
  total: number
  status: "pending" | "accepted" | "preparing" | "ready" | "dispatched" | "delivered" | "cancelled"
  delivery_address: string
  payment_method: string
  special_instructions?: string
  created_at: string
  updated_at: string
}

// Database API Functions
export class DatabaseAPI {
  private baseUrl: string

  constructor(baseUrl = "/api") {
    this.baseUrl = baseUrl
  }

  // Kitchen Management APIs
  async getKitchenMeals(kitchenId: string): Promise<DatabaseMeal[]> {
    const response = await fetch(`${this.baseUrl}/kitchens/${kitchenId}/meals`)
    if (!response.ok) throw new Error("Failed to fetch meals")
    return response.json()
  }

  async createMeal(
    kitchenId: string,
    meal: Omit<DatabaseMeal, "id" | "created_at" | "updated_at">,
  ): Promise<DatabaseMeal> {
    const response = await fetch(`${this.baseUrl}/kitchens/${kitchenId}/meals`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(meal),
    })
    if (!response.ok) throw new Error("Failed to create meal")
    return response.json()
  }

  async updateMeal(mealId: string, updates: Partial<DatabaseMeal>): Promise<DatabaseMeal> {
    const response = await fetch(`${this.baseUrl}/meals/${mealId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    })
    if (!response.ok) throw new Error("Failed to update meal")
    return response.json()
  }

  async deleteMeal(mealId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/meals/${mealId}`, {
      method: "DELETE",
    })
    if (!response.ok) throw new Error("Failed to delete meal")
  }

  // Customer-facing APIs
  async getAllMeals(filters?: {
    cuisine?: string
    category?: string
    dietary?: string[]
    priceRange?: [number, number]
    isVeg?: boolean
    isAvailable?: boolean
  }): Promise<DatabaseMeal[]> {
    const params = new URLSearchParams()
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          if (Array.isArray(value)) {
            params.append(key, value.join(","))
          } else {
            params.append(key, value.toString())
          }
        }
      })
    }

    const response = await fetch(`${this.baseUrl}/meals?${params}`)
    if (!response.ok) throw new Error("Failed to fetch meals")
    return response.json()
  }

  async getMealById(mealId: string): Promise<DatabaseMeal> {
    const response = await fetch(`${this.baseUrl}/meals/${mealId}`)
    if (!response.ok) throw new Error("Failed to fetch meal")
    return response.json()
  }

  // Order Management APIs
  async createOrder(order: Omit<DatabaseOrder, "id" | "created_at" | "updated_at">): Promise<DatabaseOrder> {
    const response = await fetch(`${this.baseUrl}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    })
    if (!response.ok) throw new Error("Failed to create order")
    return response.json()
  }

  async updateOrderStatus(orderId: string, status: DatabaseOrder["status"]): Promise<DatabaseOrder> {
    const response = await fetch(`${this.baseUrl}/orders/${orderId}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
    if (!response.ok) throw new Error("Failed to update order status")
    return response.json()
  }

  async getKitchenOrders(kitchenId: string, status?: string): Promise<DatabaseOrder[]> {
    const params = status ? `?status=${status}` : ""
    const response = await fetch(`${this.baseUrl}/kitchens/${kitchenId}/orders${params}`)
    if (!response.ok) throw new Error("Failed to fetch orders")
    return response.json()
  }

  // Admin APIs
  async getAllKitchens(): Promise<DatabaseKitchen[]> {
    const response = await fetch(`${this.baseUrl}/admin/kitchens`)
    if (!response.ok) throw new Error("Failed to fetch kitchens")
    return response.json()
  }

  async updateKitchenStatus(kitchenId: string, status: DatabaseKitchen["status"]): Promise<DatabaseKitchen> {
    const response = await fetch(`${this.baseUrl}/admin/kitchens/${kitchenId}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
    if (!response.ok) throw new Error("Failed to update kitchen status")
    return response.json()
  }

  async getAllOrders(filters?: {
    status?: string
    kitchenId?: string
    customerId?: string
    dateFrom?: string
    dateTo?: string
  }): Promise<DatabaseOrder[]> {
    const params = new URLSearchParams()
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          params.append(key, value)
        }
      })
    }

    const response = await fetch(`${this.baseUrl}/admin/orders?${params}`)
    if (!response.ok) throw new Error("Failed to fetch orders")
    return response.json()
  }
}

// PostgreSQL Schema (for reference)
export const DATABASE_SCHEMA = `
-- Kitchens table
CREATE TABLE kitchens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  owner_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('active', 'inactive', 'pending')),
  rating DECIMAL(2,1) DEFAULT 0,
  total_orders INTEGER DEFAULT 0,
  revenue DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Meals table
CREATE TABLE meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kitchen_id UUID REFERENCES kitchens(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(8,2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  image_url TEXT,
  is_available BOOLEAN DEFAULT true,
  preparation_time INTEGER NOT NULL, -- in minutes
  ingredients TEXT[], -- array of ingredients
  allergens TEXT[], -- array of allergens
  nutritional_info JSONB, -- JSON object with calories, protein, etc.
  tags TEXT[], -- array of tags like "High Protein", "Vegan", etc.
  is_veg BOOLEAN DEFAULT false,
  is_spicy BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'banned')),
  profile JSONB, -- JSON object with dietary preferences, allergies, etc.
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES users(id),
  kitchen_id UUID REFERENCES kitchens(id),
  items JSONB NOT NULL, -- JSON array of order items
  total DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'preparing', 'ready', 'dispatched', 'delivered', 'cancelled')),
  delivery_address TEXT NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  special_instructions TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better performance
CREATE INDEX idx_meals_kitchen_id ON meals(kitchen_id);
CREATE INDEX idx_meals_category ON meals(category);
CREATE INDEX idx_meals_is_available ON meals(is_available);
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_orders_kitchen_id ON orders(kitchen_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);

-- Triggers to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_kitchens_updated_at BEFORE UPDATE ON kitchens FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_meals_updated_at BEFORE UPDATE ON meals FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
`

// Example usage in components
export const useDatabaseAPI = () => {
  const api = new DatabaseAPI()

  return {
    // Kitchen operations
    createMeal: api.createMeal.bind(api),
    updateMeal: api.updateMeal.bind(api),
    deleteMeal: api.deleteMeal.bind(api),
    getKitchenMeals: api.getKitchenMeals.bind(api),

    // Customer operations
    getAllMeals: api.getAllMeals.bind(api),
    getMealById: api.getMealById.bind(api),

    // Order operations
    createOrder: api.createOrder.bind(api),
    updateOrderStatus: api.updateOrderStatus.bind(api),
    getKitchenOrders: api.getKitchenOrders.bind(api),

    // Admin operations
    getAllKitchens: api.getAllKitchens.bind(api),
    updateKitchenStatus: api.updateKitchenStatus.bind(api),
    getAllOrders: api.getAllOrders.bind(api),
  }
}
