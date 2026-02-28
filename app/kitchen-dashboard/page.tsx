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
import { Switch } from "@/components/ui/switch"
import {
  Bell,
  Clock,
  DollarSign,
  Plus,
  Settings,
  TrendingUp,
  Users,
  ChefHat,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Timer,
  MapPin,
  Phone,
} from "lucide-react"
import Link from "next/link"

// Types for Kitchen Dashboard
interface Order {
  id: string
  customerName: string
  customerPhone: string
  items: OrderItem[]
  total: number
  status: "pending" | "accepted" | "preparing" | "ready" | "dispatched" | "delivered"
  orderTime: string
  estimatedTime: number
  deliveryAddress: string
  paymentMethod: string
  specialInstructions?: string
}

interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
  customizations?: string[]
}

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  isAvailable: boolean
  preparationTime: number
  ingredients: string[]
  allergens: string[]
  nutritionalInfo: {
    calories: number
    protein: number
    carbs: number
    fat: number
    fiber: number
  }
  tags: string[]
  isVeg: boolean
  isSpicy: boolean
}

interface InventoryItem {
  id: string
  name: string
  currentStock: number
  minStock: number
  unit: string
  lastUpdated: string
  status: "in-stock" | "low-stock" | "out-of-stock"
}

// Sample Data
const sampleOrders: Order[] = [
  {
    id: "ORD-001",
    customerName: "John Doe",
    customerPhone: "+1-555-0123",
    items: [
      { id: "1", name: "Grilled Chicken Bowl", quantity: 2, price: 14.99 },
      { id: "2", name: "Mediterranean Salmon", quantity: 1, price: 18.99 },
    ],
    total: 48.97,
    status: "pending",
    orderTime: "2024-01-15T10:30:00Z",
    estimatedTime: 25,
    deliveryAddress: "123 Main St, New York, NY 10001",
    paymentMethod: "Credit Card",
    specialInstructions: "Extra sauce on the side",
  },
  {
    id: "ORD-002",
    customerName: "Jane Smith",
    customerPhone: "+1-555-0124",
    items: [{ id: "3", name: "Vegan Buddha Bowl", quantity: 1, price: 12.99 }],
    total: 12.99,
    status: "preparing",
    orderTime: "2024-01-15T10:45:00Z",
    estimatedTime: 20,
    deliveryAddress: "456 Oak Ave, New York, NY 10002",
    paymentMethod: "PayPal",
  },
]

const sampleMenuItems: MenuItem[] = [
  {
    id: "1",
    name: "Grilled Chicken Bowl",
    description: "High-protein bowl with quinoa and roasted vegetables",
    price: 14.99,
    category: "Bowls",
    image: "/placeholder.svg?height=200&width=300",
    isAvailable: true,
    preparationTime: 25,
    ingredients: ["Chicken breast", "Quinoa", "Broccoli", "Sweet potato", "Olive oil"],
    allergens: [],
    nutritionalInfo: { calories: 450, protein: 35, carbs: 40, fat: 12, fiber: 8 },
    tags: ["High Protein", "Gluten-Free"],
    isVeg: false,
    isSpicy: false,
  },
  {
    id: "2",
    name: "Mediterranean Salmon",
    description: "Omega-3 rich salmon with herbs and vegetables",
    price: 18.99,
    category: "Seafood",
    image: "/placeholder.svg?height=200&width=300",
    isAvailable: true,
    preparationTime: 30,
    ingredients: ["Salmon", "Olive oil", "Lemon", "Herbs", "Zucchini", "Tomatoes"],
    allergens: ["Fish"],
    nutritionalInfo: { calories: 520, protein: 42, carbs: 25, fat: 28, fiber: 6 },
    tags: ["Heart Healthy", "Omega-3"],
    isVeg: false,
    isSpicy: false,
  },
]

const sampleInventory: InventoryItem[] = [
  {
    id: "1",
    name: "Chicken Breast",
    currentStock: 50,
    minStock: 20,
    unit: "lbs",
    lastUpdated: "2024-01-15T09:00:00Z",
    status: "in-stock",
  },
  {
    id: "2",
    name: "Salmon Fillet",
    currentStock: 15,
    minStock: 10,
    unit: "lbs",
    lastUpdated: "2024-01-15T09:00:00Z",
    status: "low-stock",
  },
  {
    id: "3",
    name: "Quinoa",
    currentStock: 5,
    minStock: 15,
    unit: "lbs",
    lastUpdated: "2024-01-15T09:00:00Z",
    status: "out-of-stock",
  },
]

// Kitchen Navigation
function KitchenNavigation() {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/kitchen-dashboard" className="text-2xl font-bold text-orange-600">
              <ChefHat className="h-8 w-8 inline mr-2" />
              Kitchen Dashboard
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
            <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

// Live Orders Dashboard
function LiveOrdersDashboard({
  orders,
  onUpdateOrderStatus,
}: { orders: Order[]; onUpdateOrderStatus: (orderId: string, status: Order["status"]) => void }) {
  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "accepted":
        return "bg-blue-100 text-blue-800"
      case "preparing":
        return "bg-orange-100 text-orange-800"
      case "ready":
        return "bg-green-100 text-green-800"
      case "dispatched":
        return "bg-purple-100 text-purple-800"
      case "delivered":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return <AlertCircle className="h-4 w-4" />
      case "accepted":
        return <CheckCircle className="h-4 w-4" />
      case "preparing":
        return <Timer className="h-4 w-4" />
      case "ready":
        return <CheckCircle className="h-4 w-4" />
      case "dispatched":
        return <CheckCircle className="h-4 w-4" />
      case "delivered":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Orders</p>
                <p className="text-2xl font-bold">{orders.filter((o) => o.status === "pending").length}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Preparing</p>
                <p className="text-2xl font-bold">{orders.filter((o) => o.status === "preparing").length}</p>
              </div>
              <Timer className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Ready</p>
                <p className="text-2xl font-bold">{orders.filter((o) => o.status === "ready").length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Revenue</p>
                <p className="text-2xl font-bold">${orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {orders.map((order) => (
          <Card key={order.id} className="border-l-4 border-l-orange-500">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{order.id}</CardTitle>
                  <CardDescription>{order.customerName}</CardDescription>
                </div>
                <Badge className={getStatusColor(order.status)}>
                  {getStatusIcon(order.status)}
                  <span className="ml-1 capitalize">{order.status}</span>
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>
                      {item.quantity}x {item.name}
                    </span>
                    <span>${(item.quantity * item.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-2">
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-1" />
                <span>Est. {order.estimatedTime} min</span>
                <Phone className="h-4 w-4 ml-4 mr-1" />
                <span>{order.customerPhone}</span>
              </div>

              <div className="flex items-start text-sm text-gray-600">
                <MapPin className="h-4 w-4 mr-1 mt-0.5" />
                <span>{order.deliveryAddress}</span>
              </div>

              {order.specialInstructions && (
                <div className="bg-yellow-50 p-2 rounded text-sm">
                  <strong>Special Instructions:</strong> {order.specialInstructions}
                </div>
              )}

              <div className="flex space-x-2">
                {order.status === "pending" && (
                  <>
                    <Button
                      size="sm"
                      onClick={() => onUpdateOrderStatus(order.id, "accepted")}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => onUpdateOrderStatus(order.id, "pending")}
                      className="flex-1"
                    >
                      Reject
                    </Button>
                  </>
                )}
                {order.status === "accepted" && (
                  <Button
                    size="sm"
                    onClick={() => onUpdateOrderStatus(order.id, "preparing")}
                    className="w-full bg-orange-600 hover:bg-orange-700"
                  >
                    Start Preparing
                  </Button>
                )}
                {order.status === "preparing" && (
                  <Button
                    size="sm"
                    onClick={() => onUpdateOrderStatus(order.id, "ready")}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    Mark Ready
                  </Button>
                )}
                {order.status === "ready" && (
                  <Button
                    size="sm"
                    onClick={() => onUpdateOrderStatus(order.id, "dispatched")}
                    className="w-full bg-purple-600 hover:bg-purple-700"
                  >
                    Dispatch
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

// Menu Management
function MenuManagement({
  menuItems,
  onAddMenuItem,
  onUpdateMenuItem,
  onDeleteMenuItem,
}: {
  menuItems: MenuItem[]
  onAddMenuItem: (item: MenuItem) => void
  onUpdateMenuItem: (id: string, item: Partial<MenuItem>) => void
  onDeleteMenuItem: (id: string) => void
}) {
  const [isAddingItem, setIsAddingItem] = useState(false)
  const [editingItem, setEditingItem] = useState<string | null>(null)
  const [newItem, setNewItem] = useState<Partial<MenuItem>>({
    name: "",
    description: "",
    price: 0,
    category: "",
    preparationTime: 0,
    ingredients: [],
    allergens: [],
    nutritionalInfo: { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 },
    tags: [],
    isVeg: false,
    isSpicy: false,
    isAvailable: true,
  })

  const categories = ["Bowls", "Salads", "Seafood", "Curry", "Stir Fry", "Desserts"]
  const allergenOptions = ["Nuts", "Dairy", "Eggs", "Fish", "Shellfish", "Soy", "Gluten", "Sesame"]
  const tagOptions = ["High Protein", "Low Carb", "Vegan", "Vegetarian", "Gluten-Free", "Heart Healthy", "Spicy"]

  const handleAddItem = () => {
    if (newItem.name && newItem.price) {
      onAddMenuItem({
        ...newItem,
        id: Date.now().toString(),
        image: "/placeholder.svg?height=200&width=300",
      } as MenuItem)
      setNewItem({
        name: "",
        description: "",
        price: 0,
        category: "",
        preparationTime: 0,
        ingredients: [],
        allergens: [],
        nutritionalInfo: { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 },
        tags: [],
        isVeg: false,
        isSpicy: false,
        isAvailable: true,
      })
      setIsAddingItem(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Menu Management</h2>
        <Button onClick={() => setIsAddingItem(true)} className="bg-orange-600 hover:bg-orange-700">
          <Plus className="h-4 w-4 mr-2" />
          Add New Item
        </Button>
      </div>

      {/* Add New Item Form */}
      {isAddingItem && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Menu Item</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Item Name</Label>
                <Input
                  id="name"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  placeholder="Enter item name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={newItem.price}
                  onChange={(e) => setNewItem({ ...newItem, price: Number.parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                placeholder="Enter item description"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={newItem.category} onValueChange={(value) => setNewItem({ ...newItem, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="prepTime">Prep Time (min)</Label>
                <Input
                  id="prepTime"
                  type="number"
                  value={newItem.preparationTime}
                  onChange={(e) => setNewItem({ ...newItem, preparationTime: Number.parseInt(e.target.value) })}
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="calories">Calories</Label>
                <Input
                  id="calories"
                  type="number"
                  value={newItem.nutritionalInfo?.calories}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      nutritionalInfo: { ...newItem.nutritionalInfo!, calories: Number.parseInt(e.target.value) },
                    })
                  }
                  placeholder="0"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="protein">Protein (g)</Label>
                <Input
                  id="protein"
                  type="number"
                  value={newItem.nutritionalInfo?.protein}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      nutritionalInfo: { ...newItem.nutritionalInfo!, protein: Number.parseInt(e.target.value) },
                    })
                  }
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="carbs">Carbs (g)</Label>
                <Input
                  id="carbs"
                  type="number"
                  value={newItem.nutritionalInfo?.carbs}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      nutritionalInfo: { ...newItem.nutritionalInfo!, carbs: Number.parseInt(e.target.value) },
                    })
                  }
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fat">Fat (g)</Label>
                <Input
                  id="fat"
                  type="number"
                  value={newItem.nutritionalInfo?.fat}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      nutritionalInfo: { ...newItem.nutritionalInfo!, fat: Number.parseInt(e.target.value) },
                    })
                  }
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fiber">Fiber (g)</Label>
                <Input
                  id="fiber"
                  type="number"
                  value={newItem.nutritionalInfo?.fiber}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      nutritionalInfo: { ...newItem.nutritionalInfo!, fiber: Number.parseInt(e.target.value) },
                    })
                  }
                  placeholder="0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Ingredients (comma-separated)</Label>
              <Input
                value={newItem.ingredients?.join(", ")}
                onChange={(e) => setNewItem({ ...newItem, ingredients: e.target.value.split(", ").filter(Boolean) })}
                placeholder="Chicken, Rice, Vegetables"
              />
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Switch
                  id="isVeg"
                  checked={newItem.isVeg}
                  onCheckedChange={(checked) => setNewItem({ ...newItem, isVeg: checked })}
                />
                <Label htmlFor="isVeg">Vegetarian</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="isSpicy"
                  checked={newItem.isSpicy}
                  onCheckedChange={(checked) => setNewItem({ ...newItem, isSpicy: checked })}
                />
                <Label htmlFor="isSpicy">Spicy</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="isAvailable"
                  checked={newItem.isAvailable}
                  onCheckedChange={(checked) => setNewItem({ ...newItem, isAvailable: checked })}
                />
                <Label htmlFor="isAvailable">Available</Label>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button onClick={handleAddItem} className="bg-green-600 hover:bg-green-700">
                Add Item
              </Button>
              <Button variant="outline" onClick={() => setIsAddingItem(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Menu Items List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item) => (
          <Card key={item.id} className={`${!item.isAvailable ? "opacity-60" : ""}`}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.category}</p>
                </div>
                <div className="flex space-x-1">
                  <Button size="sm" variant="outline" onClick={() => setEditingItem(item.id)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => onDeleteMenuItem(item.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-3">{item.description}</p>

              <div className="flex justify-between items-center mb-3">
                <span className="text-xl font-bold text-green-600">${item.price}</span>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{item.preparationTime} min</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mb-3">
                {item.isVeg && (
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    Veg
                  </Badge>
                )}
                {item.isSpicy && (
                  <Badge variant="secondary" className="bg-red-100 text-red-800">
                    Spicy
                  </Badge>
                )}
                {item.tags.slice(0, 2).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="text-xs text-gray-500">
                {item.nutritionalInfo.calories} cal • {item.nutritionalInfo.protein}g protein
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Available</span>
                  <Switch
                    checked={item.isAvailable}
                    onCheckedChange={(checked) => onUpdateMenuItem(item.id, { isAvailable: checked })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Inventory Management
function InventoryManagement({ inventory }: { inventory: InventoryItem[] }) {
  const getStatusColor = (status: InventoryItem["status"]) => {
    switch (status) {
      case "in-stock":
        return "bg-green-100 text-green-800"
      case "low-stock":
        return "bg-yellow-100 text-yellow-800"
      case "out-of-stock":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Inventory Management</h2>
        <Button className="bg-orange-600 hover:bg-orange-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Stock</p>
                <p className="text-2xl font-bold">{inventory.filter((i) => i.status === "in-stock").length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Low Stock</p>
                <p className="text-2xl font-bold">{inventory.filter((i) => i.status === "low-stock").length}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Out of Stock</p>
                <p className="text-2xl font-bold">{inventory.filter((i) => i.status === "out-of-stock").length}</p>
              </div>
              <XCircle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Inventory Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Item Name</th>
                  <th className="text-left p-2">Current Stock</th>
                  <th className="text-left p-2">Min Stock</th>
                  <th className="text-left p-2">Unit</th>
                  <th className="text-left p-2">Status</th>
                  <th className="text-left p-2">Last Updated</th>
                  <th className="text-left p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="p-2 font-medium">{item.name}</td>
                    <td className="p-2">{item.currentStock}</td>
                    <td className="p-2">{item.minStock}</td>
                    <td className="p-2">{item.unit}</td>
                    <td className="p-2">
                      <Badge className={getStatusColor(item.status)}>{item.status.replace("-", " ")}</Badge>
                    </td>
                    <td className="p-2 text-sm text-gray-600">{new Date(item.lastUpdated).toLocaleDateString()}</td>
                    <td className="p-2">
                      <div className="flex space-x-1">
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Plus className="h-4 w-4" />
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

// Reports & Analytics
function ReportsAnalytics() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Reports & Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Orders</p>
                <p className="text-2xl font-bold">24</p>
                <p className="text-xs text-green-600">+12% from yesterday</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Revenue</p>
                <p className="text-2xl font-bold">$1,248</p>
                <p className="text-xs text-green-600">+8% from yesterday</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Order Value</p>
                <p className="text-2xl font-bold">$52</p>
                <p className="text-xs text-red-600">-3% from yesterday</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Customer Rating</p>
                <p className="text-2xl font-bold">4.8</p>
                <p className="text-xs text-green-600">+0.2 from last week</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Popular Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {["Grilled Chicken Bowl", "Mediterranean Salmon", "Vegan Buddha Bowl"].map((item, index) => (
                <div key={item} className="flex justify-between items-center">
                  <span className="font-medium">{item}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">{45 - index * 10} orders</span>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-600 h-2 rounded-full" style={{ width: `${100 - index * 20}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { status: "Delivered", count: 18, color: "bg-green-500" },
                { status: "Preparing", count: 4, color: "bg-orange-500" },
                { status: "Pending", count: 2, color: "bg-yellow-500" },
              ].map((item) => (
                <div key={item.status} className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="font-medium">{item.status}</span>
                  </div>
                  <span className="text-sm text-gray-600">{item.count} orders</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Main Kitchen Dashboard Component
export default function KitchenDashboard() {
  const [orders, setOrders] = useState<Order[]>(sampleOrders)
  const [menuItems, setMenuItems] = useState<MenuItem[]>(sampleMenuItems)
  const [inventory, setInventory] = useState<InventoryItem[]>(sampleInventory)

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders(orders.map((order) => (order.id === orderId ? { ...order, status } : order)))
  }

  const addMenuItem = (item: MenuItem) => {
    setMenuItems([...menuItems, item])
  }

  const updateMenuItem = (id: string, updates: Partial<MenuItem>) => {
    setMenuItems(menuItems.map((item) => (item.id === id ? { ...item, ...updates } : item)))
  }

  const deleteMenuItem = (id: string) => {
    setMenuItems(menuItems.filter((item) => item.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <KitchenNavigation />

      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Kitchen Dashboard</h1>
          <p className="text-gray-600">Manage your orders, menu, and inventory</p>
        </div>

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="orders">Live Orders</TabsTrigger>
            <TabsTrigger value="menu">Menu Management</TabsTrigger>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <LiveOrdersDashboard orders={orders} onUpdateOrderStatus={updateOrderStatus} />
          </TabsContent>

          <TabsContent value="menu">
            <MenuManagement
              menuItems={menuItems}
              onAddMenuItem={addMenuItem}
              onUpdateMenuItem={updateMenuItem}
              onDeleteMenuItem={deleteMenuItem}
            />
          </TabsContent>

          <TabsContent value="inventory">
            <InventoryManagement inventory={inventory} />
          </TabsContent>

          <TabsContent value="reports">
            <ReportsAnalytics />
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notifications & Announcements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                    <div className="flex items-center">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                      <span className="font-medium">Low Stock Alert</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Salmon Fillet is running low (15 lbs remaining)</p>
                  </div>
                  <div className="p-4 bg-red-50 border border-red-200 rounded">
                    <div className="flex items-center">
                      <XCircle className="h-5 w-5 text-red-600 mr-2" />
                      <span className="font-medium">Out of Stock</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Quinoa is out of stock. Please restock immediately.</p>
                  </div>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                    <div className="flex items-center">
                      <Bell className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="font-medium">System Update</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      New features have been added to the dashboard. Check them out!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
