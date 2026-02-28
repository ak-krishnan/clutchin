"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Clock, Package, Truck, Home, DollarSign, User, LogOut, Settings, Bell } from "lucide-react"
import Link from "next/link"

// Types for Delivery Dashboard
interface Order {
  id: number
  customer_name: string
  customer_phone: string
  kitchen_name: string
  kitchen_address: string
  delivery_address: string
  status: string
  total_amount: number
  payment_method: string
  created_at: string
  estimated_delivery_time: string
}

// Delivery Navigation
function DeliveryNavigation() {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/login")
  }

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/delivery-dashboard" className="text-2xl font-bold text-purple-600">
              <Truck className="h-8 w-8 inline mr-2" />
              Delivery Dashboard
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button size="sm" className="bg-purple-600 hover:bg-purple-700" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

// Active Orders
function ActiveOrders({
  orders,
  onUpdateStatus,
}: { orders: Order[]; onUpdateStatus: (orderId: number, status: string) => void }) {
  const activeOrders = orders.filter((order) => order.status === "dispatched" || order.status === "out_for_delivery")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "dispatched":
        return "bg-blue-100 text-blue-800"
      case "out_for_delivery":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Active Deliveries</h2>

      {activeOrders.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <Package className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium">No active deliveries</h3>
            <p className="text-gray-500 mt-2">Check available orders to pick up new deliveries</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeOrders.map((order) => (
            <Card key={order.id} className="border-l-4 border-l-purple-500">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                    <CardDescription>{order.customer_name}</CardDescription>
                  </div>
                  <Badge className={getStatusColor(order.status)}>
                    {order.status === "dispatched" ? "Pickup Ready" : "Out for Delivery"}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-start text-sm">
                    <MapPin className="h-4 w-4 mr-2 mt-0.5 text-purple-500" />
                    <div>
                      <p className="font-medium">Pickup from:</p>
                      <p>{order.kitchen_name}</p>
                      <p className="text-gray-600">{order.kitchen_address}</p>
                    </div>
                  </div>

                  <div className="flex items-start text-sm">
                    <Home className="h-4 w-4 mr-2 mt-0.5 text-purple-500" />
                    <div>
                      <p className="font-medium">Deliver to:</p>
                      <p className="text-gray-600">{order.delivery_address}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-1 text-gray-500" />
                    <span>{order.customer_phone}</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="h-4 w-4 mr-1 text-gray-500" />
                    <span>{order.payment_method}</span>
                  </div>
                </div>

                <div className="border-t pt-3 flex justify-between items-center">
                  <div className="text-lg font-bold">${order.total_amount.toFixed(2)}</div>
                  {order.status === "dispatched" ? (
                    <Button
                      onClick={() => onUpdateStatus(order.id, "out_for_delivery")}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      Start Delivery
                    </Button>
                  ) : (
                    <Button
                      onClick={() => onUpdateStatus(order.id, "delivered")}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Complete Delivery
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

// Available Orders
function AvailableOrders({ orders, onAcceptOrder }: { orders: Order[]; onAcceptOrder: (orderId: number) => void }) {
  const availableOrders = orders.filter((order) => order.status === "ready")

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Available Orders</h2>

      {availableOrders.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <Package className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium">No available orders</h3>
            <p className="text-gray-500 mt-2">Check back soon for new delivery opportunities</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableOrders.map((order) => (
            <Card key={order.id}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold">Order #{order.id}</h3>
                    <p className="text-sm text-gray-600">{order.kitchen_name}</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Ready for Pickup</Badge>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center text-sm">
                    <MapPin className="h-4 w-4 mr-1 text-gray-500" />
                    <span className="truncate">{order.kitchen_address}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Home className="h-4 w-4 mr-1 text-gray-500" />
                    <span className="truncate">{order.delivery_address}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="font-bold">${order.total_amount.toFixed(2)}</span>
                  <Button
                    size="sm"
                    onClick={() => onAcceptOrder(order.id)}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    Accept
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

// Delivery History
function DeliveryHistory({ orders }: { orders: Order[] }) {
  const completedOrders = orders.filter((order) => order.status === "delivered")

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Delivery History</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Deliveries</p>
                <p className="text-2xl font-bold">{completedOrders.length}</p>
              </div>
              <Package className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Earnings</p>
                <p className="text-2xl font-bold">
                  ${completedOrders.reduce((sum, order) => sum + order.total_amount * 0.1, 0).toFixed(2)}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Delivery Time</p>
                <p className="text-2xl font-bold">24 min</p>
              </div>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Rating</p>
                <p className="text-2xl font-bold">4.8</p>
              </div>
              <User className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {completedOrders.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <Package className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium">No delivery history</h3>
            <p className="text-gray-500 mt-2">Your completed deliveries will appear here</p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Recent Deliveries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Order ID</th>
                    <th className="text-left p-2">Customer</th>
                    <th className="text-left p-2">Restaurant</th>
                    <th className="text-left p-2">Amount</th>
                    <th className="text-left p-2">Date</th>
                    <th className="text-left p-2">Earnings</th>
                  </tr>
                </thead>
                <tbody>
                  {completedOrders.map((order) => (
                    <tr key={order.id} className="border-b">
                      <td className="p-2 font-medium">#{order.id}</td>
                      <td className="p-2">{order.customer_name}</td>
                      <td className="p-2">{order.kitchen_name}</td>
                      <td className="p-2">${order.total_amount.toFixed(2)}</td>
                      <td className="p-2">{new Date(order.created_at).toLocaleDateString()}</td>
                      <td className="p-2">${(order.total_amount * 0.1).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// Main Delivery Dashboard Component
export default function DeliveryDashboard() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      router.push("/login")
      return
    }

    try {
      const parsedUser = JSON.parse(storedUser)
      setUser(parsedUser)
    } catch {
      localStorage.removeItem("user")
      router.push("/login")
      return
    }

    const fetchOrders = async () => {
      try {
        const response = await fetch("/api/orders")
        if (!response.ok) {
          throw new Error("Failed to fetch orders")
        }
        const data = await response.json()
        setOrders(data)
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError("An unknown error occurred")
        }
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  const handleUpdateStatus = async (orderId: number, status: string) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      })
      if (!response.ok) {
        throw new Error("Failed to update order status")
      }
      const updatedOrder = await response.json()
      setOrders((prevOrders) =>
        prevOrders.map((order) => (order.id === orderId ? updatedOrder : order))
      )
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError("An unexpected error occurred")
      }
    }
  }

  const handleAcceptOrder = async (orderId: number) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: "dispatched" }),
      })
      if (!response.ok) {
        throw new Error("Failed to accept order")
      }
      const updatedOrder = await response.json()
      setOrders((prevOrders) =>
        prevOrders.map((order) => (order.id === orderId ? updatedOrder : order))
      )
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError("An unexpected error occurred")
      }
    }
  }

  if (loading || !user) {
    return <div className="text-center p-8">Loading...</div>
  }

  if (error) {
    return <div className="text-center p-8 text-red-500">{error}</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DeliveryNavigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Welcome, {user.name}</h1>
        <ActiveOrders orders={orders} onUpdateStatus={handleUpdateStatus} />
        <AvailableOrders orders={orders} onAcceptOrder={handleAcceptOrder} />
        <DeliveryHistory orders={orders} />
      </div>
    </div>
  )
}
