"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Shield,
  Users,
  Store,
  Package,
  MessageSquare,
  Settings,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  AlertTriangle,
  DollarSign,
  TrendingUp,
  Clock,
  Star,
} from "lucide-react"
import Link from "next/link"

// Types for Admin Panel
interface User {
  id: string
  name: string
  email: string
  phone: string
  status: "active" | "inactive" | "banned"
  joinDate: string
  totalOrders: number
  totalSpent: number
  lastOrder: string
}

interface Kitchen {
  id: string
  name: string
  owner: string
  email: string
  phone: string
  address: string
  status: "active" | "inactive" | "pending"
  rating: number
  totalOrders: number
  revenue: number
  joinDate: string
}

interface AdminOrder {
  id: string
  customerName: string
  kitchenName: string
  items: string[]
  total: number
  status: "pending" | "confirmed" | "preparing" | "delivered" | "cancelled"
  orderDate: string
  deliveryTime: string
}

interface Coupon {
  id: string
  code: string
  description: string
  type: "percentage" | "fixed"
  value: number
  minOrder: number
  maxDiscount?: number
  validFrom: string
  validTo: string
  usageLimit: number
  usedCount: number
  isActive: boolean
}

interface SupportTicket {
  id: string
  customerName: string
  email: string
  subject: string
  priority: "low" | "medium" | "high" | "urgent"
  status: "open" | "in-progress" | "resolved" | "closed"
  createdDate: string
  lastUpdate: string
}

// Sample Data
const sampleUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    phone: "+1-555-0123",
    status: "active",
    joinDate: "2024-01-15",
    totalOrders: 24,
    totalSpent: 486.5,
    lastOrder: "2024-01-20",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+1-555-0124",
    status: "active",
    joinDate: "2024-01-10",
    totalOrders: 18,
    totalSpent: 324.75,
    lastOrder: "2024-01-19",
  },
]

const sampleKitchens: Kitchen[] = [
  {
    id: "1",
    name: "Healthy Bites Kitchen",
    owner: "Chef Maria",
    email: "maria@healthybites.com",
    phone: "+1-555-0200",
    address: "123 Food St, New York, NY",
    status: "active",
    rating: 4.8,
    totalOrders: 156,
    revenue: 3240.5,
    joinDate: "2023-12-01",
  },
  {
    id: "2",
    name: "Green Garden Meals",
    owner: "Chef David",
    email: "david@greengarden.com",
    phone: "+1-555-0201",
    address: "456 Organic Ave, New York, NY",
    status: "pending",
    rating: 0,
    totalOrders: 0,
    revenue: 0,
    joinDate: "2024-01-20",
  },
]

const sampleOrders: AdminOrder[] = [
  {
    id: "ORD-001",
    customerName: "John Doe",
    kitchenName: "Healthy Bites Kitchen",
    items: ["Grilled Chicken Bowl", "Mediterranean Salmon"],
    total: 48.97,
    status: "delivered",
    orderDate: "2024-01-20T10:30:00Z",
    deliveryTime: "2024-01-20T11:15:00Z",
  },
  {
    id: "ORD-002",
    customerName: "Jane Smith",
    kitchenName: "Green Garden Meals",
    items: ["Vegan Buddha Bowl"],
    total: 12.99,
    status: "preparing",
    orderDate: "2024-01-20T11:00:00Z",
    deliveryTime: "2024-01-20T11:45:00Z",
  },
]

const sampleCoupons: Coupon[] = [
  {
    id: "1",
    code: "WELCOME20",
    description: "20% off for new customers",
    type: "percentage",
    value: 20,
    minOrder: 25,
    maxDiscount: 10,
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    usageLimit: 1000,
    usedCount: 245,
    isActive: true,
  },
  {
    id: "2",
    code: "SAVE5",
    description: "$5 off on orders above $30",
    type: "fixed",
    value: 5,
    minOrder: 30,
    validFrom: "2024-01-01",
    validTo: "2024-06-30",
    usageLimit: 500,
    usedCount: 123,
    isActive: true,
  },
]

const sampleTickets: SupportTicket[] = [
  {
    id: "TKT-001",
    customerName: "John Doe",
    email: "john@example.com",
    subject: "Order not delivered",
    priority: "high",
    status: "open",
    createdDate: "2024-01-20T09:00:00Z",
    lastUpdate: "2024-01-20T09:00:00Z",
  },
  {
    id: "TKT-002",
    customerName: "Jane Smith",
    email: "jane@example.com",
    subject: "Refund request",
    priority: "medium",
    status: "in-progress",
    createdDate: "2024-01-19T14:30:00Z",
    lastUpdate: "2024-01-20T08:15:00Z",
  },
]

// Admin Navigation
function AdminNavigation() {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/admin" className="text-2xl font-bold text-blue-600">
              <Shield className="h-8 w-8 inline mr-2" />
              Admin Panel
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

// Dashboard Overview
function DashboardOverview() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Dashboard Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Users</p>
                <p className="text-2xl font-bold">1,248</p>
                <p className="text-xs text-green-600">+12% this month</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Kitchens</p>
                <p className="text-2xl font-bold">45</p>
                <p className="text-xs text-green-600">+3 this week</p>
              </div>
              <Store className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold">3,456</p>
                <p className="text-xs text-green-600">+8% this week</p>
              </div>
              <Package className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Revenue</p>
                <p className="text-2xl font-bold">$45,678</p>
                <p className="text-xs text-green-600">+15% this month</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sampleOrders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-gray-600">{order.customerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${order.total}</p>
                    <Badge
                      className={
                        order.status === "delivered"
                          ? "bg-green-100 text-green-800"
                          : order.status === "preparing"
                            ? "bg-orange-100 text-orange-800"
                            : "bg-blue-100 text-blue-800"
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Support Tickets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sampleTickets.slice(0, 5).map((ticket) => (
                <div key={ticket.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">{ticket.subject}</p>
                    <p className="text-sm text-gray-600">{ticket.customerName}</p>
                  </div>
                  <div className="text-right">
                    <Badge
                      className={
                        ticket.priority === "urgent"
                          ? "bg-red-100 text-red-800"
                          : ticket.priority === "high"
                            ? "bg-orange-100 text-orange-800"
                            : ticket.priority === "medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-blue-100 text-blue-800"
                      }
                    >
                      {ticket.priority}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">{ticket.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// User Management
function UserManagement({ users }: { users: User[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || user.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: User["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      case "banned":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">User Management</h2>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>

      <div className="flex space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="banned">Banned</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4">User</th>
                  <th className="text-left p-4">Contact</th>
                  <th className="text-left p-4">Status</th>
                  <th className="text-left p-4">Orders</th>
                  <th className="text-left p-4">Total Spent</th>
                  <th className="text-left p-4">Join Date</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b">
                    <td className="p-4">
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-gray-600">ID: {user.id}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="text-sm">{user.email}</p>
                        <p className="text-sm text-gray-600">{user.phone}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge className={getStatusColor(user.status)}>{user.status}</Badge>
                    </td>
                    <td className="p-4">{user.totalOrders}</td>
                    <td className="p-4">${user.totalSpent.toFixed(2)}</td>
                    <td className="p-4">{new Date(user.joinDate).toLocaleDateString()}</td>
                    <td className="p-4">
                      <div className="flex space-x-1">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="destructive">
                          <Ban className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Kitchen Management
function KitchenManagement({ kitchens }: { kitchens: Kitchen[] }) {
  const getStatusColor = (status: Kitchen["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Kitchen Management</h2>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Kitchen
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kitchens.map((kitchen) => (
          <Card key={kitchen.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{kitchen.name}</CardTitle>
                  <CardDescription>Owner: {kitchen.owner}</CardDescription>
                </div>
                <Badge className={getStatusColor(kitchen.status)}>{kitchen.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm">
                <p>
                  <strong>Email:</strong> {kitchen.email}
                </p>
                <p>
                  <strong>Phone:</strong> {kitchen.phone}
                </p>
                <p>
                  <strong>Address:</strong> {kitchen.address}
                </p>
              </div>

              {kitchen.status === "active" && (
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Rating</p>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="font-medium">{kitchen.rating}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-600">Orders</p>
                    <p className="font-medium">{kitchen.totalOrders}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Revenue</p>
                    <p className="font-medium">${kitchen.revenue.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Joined</p>
                    <p className="font-medium">{new Date(kitchen.joinDate).toLocaleDateString()}</p>
                  </div>
                </div>
              )}

              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Edit className="h-4 w-4" />
                </Button>
                {kitchen.status === "pending" && (
                  <>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="destructive">
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </>
                )}
                {kitchen.status === "active" && (
                  <Button size="sm" variant="destructive">
                    <Ban className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Order Management
function OrderManagement({ orders }: { orders: AdminOrder[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: AdminOrder["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "preparing":
        return "bg-orange-100 text-orange-800"
      case "delivered":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Order Management</h2>

      <div className="flex space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="preparing">Preparing</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4">Order ID</th>
                  <th className="text-left p-4">Customer</th>
                  <th className="text-left p-4">Kitchen</th>
                  <th className="text-left p-4">Items</th>
                  <th className="text-left p-4">Total</th>
                  <th className="text-left p-4">Status</th>
                  <th className="text-left p-4">Order Date</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b">
                    <td className="p-4 font-medium">{order.id}</td>
                    <td className="p-4">{order.customerName}</td>
                    <td className="p-4">{order.kitchenName}</td>
                    <td className="p-4">
                      <div className="text-sm">
                        {order.items.slice(0, 2).map((item, index) => (
                          <div key={index}>{item}</div>
                        ))}
                        {order.items.length > 2 && <div className="text-gray-500">+{order.items.length - 2} more</div>}
                      </div>
                    </td>
                    <td className="p-4 font-medium">${order.total.toFixed(2)}</td>
                    <td className="p-4">
                      <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                    </td>
                    <td className="p-4">{new Date(order.orderDate).toLocaleDateString()}</td>
                    <td className="p-4">
                      <div className="flex space-x-1">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Coupon Management
function CouponManagement({ coupons }: { coupons: Coupon[] }) {
  const [isAddingCoupon, setIsAddingCoupon] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Promotions & Coupons</h2>
        <Button onClick={() => setIsAddingCoupon(true)} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Coupon
        </Button>
      </div>

      {isAddingCoupon && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Coupon</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="code">Coupon Code</Label>
                <Input id="code" placeholder="Enter coupon code" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Discount Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage</SelectItem>
                    <SelectItem value="fixed">Fixed Amount</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Enter coupon description" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="value">Discount Value</Label>
                <Input id="value" type="number" placeholder="0" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="minOrder">Min Order Amount</Label>
                <Input id="minOrder" type="number" placeholder="0" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="usageLimit">Usage Limit</Label>
                <Input id="usageLimit" type="number" placeholder="0" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="validFrom">Valid From</Label>
                <Input id="validFrom" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="validTo">Valid To</Label>
                <Input id="validTo" type="date" />
              </div>
            </div>

            <div className="flex space-x-2">
              <Button className="bg-green-600 hover:bg-green-700">Create Coupon</Button>
              <Button variant="outline" onClick={() => setIsAddingCoupon(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map((coupon) => (
          <Card key={coupon.id} className={!coupon.isActive ? "opacity-60" : ""}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg font-mono">{coupon.code}</CardTitle>
                  <CardDescription>{coupon.description}</CardDescription>
                </div>
                <Badge className={coupon.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                  {coupon.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Discount</p>
                  <p className="font-medium">
                    {coupon.type === "percentage" ? `${coupon.value}%` : `$${coupon.value}`}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Min Order</p>
                  <p className="font-medium">${coupon.minOrder}</p>
                </div>
                <div>
                  <p className="text-gray-600">Used</p>
                  <p className="font-medium">
                    {coupon.usedCount}/{coupon.usageLimit}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Valid Until</p>
                  <p className="font-medium">{new Date(coupon.validTo).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${(coupon.usedCount / coupon.usageLimit) * 100}%` }}
                ></div>
              </div>

              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Support Tickets
function SupportTickets({ tickets }: { tickets: SupportTicket[] }) {
  const getPriorityColor = (priority: SupportTicket["priority"]) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: SupportTicket["status"]) => {
    switch (status) {
      case "open":
        return "bg-red-100 text-red-800"
      case "in-progress":
        return "bg-orange-100 text-orange-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      case "closed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Support Tickets</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Open Tickets</p>
                <p className="text-2xl font-bold">{tickets.filter((t) => t.status === "open").length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-bold">{tickets.filter((t) => t.status === "in-progress").length}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Resolved</p>
                <p className="text-2xl font-bold">{tickets.filter((t) => t.status === "resolved").length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Response Time</p>
                <p className="text-2xl font-bold">2.4h</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4">Ticket ID</th>
                  <th className="text-left p-4">Customer</th>
                  <th className="text-left p-4">Subject</th>
                  <th className="text-left p-4">Priority</th>
                  <th className="text-left p-4">Status</th>
                  <th className="text-left p-4">Created</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="border-b">
                    <td className="p-4 font-medium">{ticket.id}</td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium">{ticket.customerName}</p>
                        <p className="text-sm text-gray-600">{ticket.email}</p>
                      </div>
                    </td>
                    <td className="p-4">{ticket.subject}</td>
                    <td className="p-4">
                      <Badge className={getPriorityColor(ticket.priority)}>{ticket.priority}</Badge>
                    </td>
                    <td className="p-4">
                      <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
                    </td>
                    <td className="p-4">{new Date(ticket.createdDate).toLocaleDateString()}</td>
                    <td className="p-4">
                      <div className="flex space-x-1">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Main Admin Panel Component
export default function AdminPanel() {
  const [users, setUsers] = useState<User[]>(sampleUsers)
  const [kitchens, setKitchens] = useState<Kitchen[]>(sampleKitchens)
  const [orders, setOrders] = useState<AdminOrder[]>(sampleOrders)
  const [coupons, setCoupons] = useState<Coupon[]>(sampleCoupons)
  const [tickets, setTickets] = useState<SupportTicket[]>(sampleTickets)

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavigation />

      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-600">Manage your platform, users, and operations</p>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="kitchens">Kitchens</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="coupons">Coupons</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <DashboardOverview />
          </TabsContent>

          <TabsContent value="orders">
            <OrderManagement orders={orders} />
          </TabsContent>

          <TabsContent value="kitchens">
            <KitchenManagement kitchens={kitchens} />
          </TabsContent>

          <TabsContent value="users">
            <UserManagement users={users} />
          </TabsContent>

          <TabsContent value="products">
            <Card>
              <CardHeader>
                <CardTitle>Product & Category Management</CardTitle>
                <CardDescription>Manage global product categories and featured items</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Product management interface coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="coupons">
            <CouponManagement coupons={coupons} />
          </TabsContent>

          <TabsContent value="support">
            <SupportTickets tickets={tickets} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
