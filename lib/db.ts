import { neon } from "@neondatabase/serverless"
import bcrypt from "bcryptjs"

// Create a SQL client using Neon's serverless driver
const sql = neon(process.env.DATABASE_URL!)

// Helper function to execute SQL queries
export async function query(text: string, params?: any[]) {
  const start = Date.now()
  try {
    console.log("Executing query:", { text, params })
    const result = await sql(text, params || [])
    const duration = Date.now() - start
    console.log("Query executed successfully", { duration, rowCount: result.length })
    return { rows: result, rowCount: result.length }
  } catch (error) {
    console.error("Error executing query", { text, params, error })
    throw error
  }
}

// User authentication functions
export async function createUser(userData: {
  name: string
  email?: string
  phone?: string
  password: string
  role: "customer" | "kitchen" | "delivery" | "admin"
}) {
  const { name, email, phone, password, role } = userData

  // Ensure either email or phone is provided
  if (!email && !phone) {
    throw new Error("Either email or phone must be provided")
  }

  try {
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Check if user already exists
    if (email) {
      const existingUser = await sql`SELECT id FROM users WHERE email = ${email}`
      if (existingUser.length > 0) {
        throw new Error("User with this email already exists")
      }
    }

    if (phone) {
      const existingUser = await sql`SELECT id FROM users WHERE phone = ${phone}`
      if (existingUser.length > 0) {
        throw new Error("User with this phone number already exists")
      }
    }

    const result = await sql`
      INSERT INTO users (name, email, phone, password, role) 
      VALUES (${name}, ${email || null}, ${phone || null}, ${hashedPassword}, ${role})
      RETURNING id, name, email, phone, role
    `

    return result[0]
  } catch (error: any) {
    console.error("Error creating user:", error)
    throw new Error(error.message || "Failed to create user")
  }
}

export async function loginWithEmail(email: string, password: string) {
  try {
    console.log("Attempting login for email:", email)

    const result = await sql`
      SELECT id, name, email, phone, role, password 
      FROM users 
      WHERE email = ${email}
    `

    console.log("Login query result:", { found: result.length > 0 })

    if (result.length === 0) {
      return null
    }

    const user = result[0]
    const isValidPassword = await bcrypt.compare(password, user.password)

    if (!isValidPassword) {
      return null
    }

    // Remove password from returned user object
    const { password: _, ...userWithoutPassword } = user
    return userWithoutPassword
  } catch (error) {
    console.error("Login error:", error)
    return null
  }
}

export async function generateOTP(phone: string) {
  try {
    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString()

    // OTP expires in 10 minutes
    const expiresAt = new Date()
    expiresAt.setMinutes(expiresAt.getMinutes() + 10)

    // Delete any existing OTPs for this phone
    await sql`DELETE FROM otp_verifications WHERE phone = ${phone}`

    // Insert new OTP
    await sql`
      INSERT INTO otp_verifications (phone, otp, expires_at) 
      VALUES (${phone}, ${otp}, ${expiresAt.toISOString()})
    `

    // In a real application, you would send this OTP via SMS
    console.log(`OTP for ${phone}: ${otp}`)

    return { success: true, message: "OTP sent successfully" }
  } catch (error) {
    console.error("Generate OTP error:", error)
    throw error
  }
}

export async function verifyOTP(phone: string, otp: string) {
  try {
    const result = await sql`
      SELECT * FROM otp_verifications 
      WHERE phone = ${phone} AND otp = ${otp} AND expires_at > NOW()
    `

    if (result.length === 0) {
      return { success: false, message: "Invalid or expired OTP" }
    }

    // Delete the OTP after successful verification
    await sql`DELETE FROM otp_verifications WHERE phone = ${phone}`

    // Check if user exists
    const userResult = await sql`
      SELECT id, name, email, phone, role 
      FROM users 
      WHERE phone = ${phone}
    `

    if (userResult.length === 0) {
      return { success: true, exists: false, message: "Phone verified, user does not exist" }
    }

    return { success: true, exists: true, user: userResult[0], message: "OTP verified successfully" }
  } catch (error) {
    console.error("Verify OTP error:", error)
    throw error
  }
}

// Kitchen dashboard functions
export async function getKitchenMetrics(kitchenId: number) {
  try {
    const result = await sql`
      SELECT 
        (SELECT COUNT(*) FROM orders WHERE kitchen_id = ${kitchenId}) AS total_orders,
        (SELECT COUNT(*) FROM orders WHERE kitchen_id = ${kitchenId} AND status = 'ready') AS orders_ready,
        (SELECT COUNT(*) FROM orders WHERE kitchen_id = ${kitchenId} AND payment_status = 'paid') AS payments_received,
        (SELECT COUNT(*) FROM orders WHERE kitchen_id = ${kitchenId} AND status = 'dispatched') AS orders_dispatched,
        (SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE kitchen_id = ${kitchenId} AND payment_status = 'paid') AS total_revenue,
        (SELECT COALESCE(SUM(total_amount), 0) * 0.8 FROM orders WHERE kitchen_id = ${kitchenId} AND payment_status = 'paid') AS total_profit
    `

    return (
      result[0] || {
        total_orders: 0,
        orders_ready: 0,
        payments_received: 0,
        orders_dispatched: 0,
        total_revenue: 0,
        total_profit: 0,
      }
    )
  } catch (error) {
    console.error("Get kitchen metrics error:", error)
    throw error
  }
}

export async function getKitchenOrders(kitchenId: number) {
  try {
    const result = await sql`
      SELECT o.*, 
        u.name as customer_name, 
        u.phone as customer_phone,
        dp.name as delivery_partner_name,
        dp.phone as delivery_partner_phone
      FROM orders o
      JOIN users u ON o.customer_id = u.id
      LEFT JOIN users dp ON o.delivery_partner_id = dp.id
      WHERE o.kitchen_id = ${kitchenId}
      ORDER BY o.created_at DESC
    `

    // Get order items for each order
    for (const order of result) {
      const itemsResult = await sql`
        SELECT oi.*, m.name, m.description
        FROM order_items oi
        JOIN meals m ON oi.meal_id = m.id
        WHERE oi.order_id = ${order.id}
      `
      order.items = itemsResult
    }

    return result
  } catch (error) {
    console.error("Get kitchen orders error:", error)
    throw error
  }
}

export async function getKitchenMeals(kitchenId: number) {
  try {
    const result = await sql`
      SELECT * FROM meals
      WHERE kitchen_id = ${kitchenId}
      ORDER BY name
    `

    return result
  } catch (error) {
    console.error("Get kitchen meals error:", error)
    throw error
  }
}

export async function updateOrderStatus(orderId: number, status: string) {
  try {
    const result = await sql`
      UPDATE orders
      SET status = ${status}, updated_at = NOW()
      WHERE id = ${orderId}
      RETURNING *
    `

    return result[0]
  } catch (error) {
    console.error("Update order status error:", error)
    throw error
  }
}

// Delivery partner functions
export async function getDeliveryPartnerOrders(partnerId: number) {
  try {
    const result = await sql`
      SELECT o.*, 
        u.name as customer_name, 
        u.phone as customer_phone,
        k.name as kitchen_name,
        k.address as kitchen_address
      FROM orders o
      JOIN users u ON o.customer_id = u.id
      JOIN kitchens k ON o.kitchen_id = k.id
      WHERE o.delivery_partner_id = ${partnerId} OR o.status = 'ready'
      ORDER BY 
        CASE WHEN o.delivery_partner_id = ${partnerId} THEN 0 ELSE 1 END,
        o.created_at DESC
    `

    return result
  } catch (error) {
    console.error("Get delivery partner orders error:", error)
    throw error
  }
}

export async function assignDeliveryPartner(orderId: number, partnerId: number) {
  try {
    const result = await sql`
      UPDATE orders
      SET delivery_partner_id = ${partnerId}, status = 'dispatched', updated_at = NOW()
      WHERE id = ${orderId}
      RETURNING *
    `

    return result[0]
  } catch (error) {
    console.error("Assign delivery partner error:", error)
    throw error
  }
}

export async function updateDeliveryStatus(orderId: number, status: string) {
  try {
    const result = await sql`
      UPDATE orders
      SET status = ${status}, updated_at = NOW()
      WHERE id = ${orderId}
      RETURNING *
    `

    return result[0]
  } catch (error) {
    console.error("Update delivery status error:", error)
    throw error
  }
}

// Customer functions
export async function getMeals() {
  try {
    const result = await sql`
      SELECT m.*, k.name as kitchen_name
      FROM meals m
      JOIN kitchens k ON m.kitchen_id = k.id
      WHERE m.is_available = true
      ORDER BY m.name
    `

    return result
  } catch (error) {
    console.error("Get meals error:", error)
    // Return empty array if tables don't exist yet
    return []
  }
}

export async function createOrder(orderData: {
  customer_id: number
  kitchen_id: number
  total_amount: number
  delivery_address: string
  payment_method: string
  special_instructions?: string
  items: Array<{
    meal_id: number
    quantity: number
    price: number
    customizations?: string[]
  }>
}) {
  try {
    // Create the order
    const orderResult = await sql`
      INSERT INTO orders (
        customer_id, kitchen_id, total_amount, delivery_address, 
        payment_method, special_instructions, status
      )
      VALUES (${orderData.customer_id}, ${orderData.kitchen_id}, ${orderData.total_amount}, 
              ${orderData.delivery_address}, ${orderData.payment_method}, 
              ${orderData.special_instructions || null}, 'pending')
      RETURNING *
    `

    const order = orderResult[0]

    // Create order items
    for (const item of orderData.items) {
      await sql`
        INSERT INTO order_items (
          order_id, meal_id, quantity, price, customizations
        )
        VALUES (${order.id}, ${item.meal_id}, ${item.quantity}, ${item.price}, ${JSON.stringify(item.customizations || [])})
      `
    }

    return order
  } catch (error) {
    console.error("Create order error:", error)
    throw error
  }
}

// Admin functions
export async function getAdminDashboardMetrics() {
  try {
    const result = await sql`
      SELECT 
        (SELECT COUNT(*) FROM users WHERE role = 'customer') AS total_customers,
        (SELECT COUNT(*) FROM kitchens) AS total_kitchens,
        (SELECT COUNT(*) FROM users WHERE role = 'delivery') AS total_delivery_partners,
        (SELECT COUNT(*) FROM orders) AS total_orders,
        (SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE payment_status = 'paid') AS total_revenue
    `

    return (
      result[0] || {
        total_customers: 0,
        total_kitchens: 0,
        total_delivery_partners: 0,
        total_orders: 0,
        total_revenue: 0,
      }
    )
  } catch (error) {
    console.error("Get admin dashboard metrics error:", error)
    // Return default values if tables don't exist yet
    return {
      total_customers: 0,
      total_kitchens: 0,
      total_delivery_partners: 0,
      total_orders: 0,
      total_revenue: 0,
    }
  }
}

export async function getUsers(role?: string) {
  try {
    let result
    if (role) {
      result = await sql`
        SELECT id, name, email, phone, role, created_at 
        FROM users 
        WHERE role = ${role}
        ORDER BY created_at DESC
      `
    } else {
      result = await sql`
        SELECT id, name, email, phone, role, created_at 
        FROM users
        ORDER BY created_at DESC
      `
    }

    return result
  } catch (error) {
    console.error("Get users error:", error)
    return []
  }
}

export async function getKitchens() {
  try {
    const result = await sql`
      SELECT k.*, u.name as owner_name
      FROM kitchens k
      JOIN users u ON k.owner_id = u.id
      ORDER BY k.created_at DESC
    `

    return result
  } catch (error) {
    console.error("Get kitchens error:", error)
    return []
  }
}

export async function getOrders() {
  try {
    const result = await sql`
      SELECT o.*, 
        u.name as customer_name,
        k.name as kitchen_name,
        dp.name as delivery_partner_name
      FROM orders o
      JOIN users u ON o.customer_id = u.id
      JOIN kitchens k ON o.kitchen_id = k.id
      LEFT JOIN users dp ON o.delivery_partner_id = dp.id
      ORDER BY o.created_at DESC
    `

    return result
  } catch (error) {
    console.error("Get orders error:", error)
    return []
  }
}
