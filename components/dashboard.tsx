"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { UserProfile, Meal } from "@/types/user"
import { MealRecommendations } from "@/components/meal-recommendations"
import { UserProfileCard } from "@/components/user-profile-card"
import { ShoppingCart, User, Heart, Clock } from "lucide-react"

interface DashboardProps {
  user: UserProfile
  onEditProfile: () => void
}

export function Dashboard({ user, onEditProfile }: DashboardProps) {
  const [cart, setCart] = useState<Meal[]>([])
  const [favorites, setFavorites] = useState<string[]>([])

  const addToCart = (meal: Meal) => {
    setCart((prev) => [...prev, meal])
  }

  const removeFromCart = (mealId: string) => {
    setCart((prev) => prev.filter((meal) => meal.id !== mealId))
  }

  const toggleFavorite = (mealId: string) => {
    setFavorites((prev) => (prev.includes(mealId) ? prev.filter((id) => id !== mealId) : [...prev, mealId]))
  }

  const cartTotal = cart.reduce((sum, meal) => sum + meal.price, 0)

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
          <p className="text-gray-600">Your personalized meal recommendations are ready</p>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onEditProfile}>
            <User className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>

          <Button variant="outline" size="sm" className="relative">
            <Heart className="h-4 w-4 mr-2" />
            Favorites
            {favorites.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {favorites.length}
              </Badge>
            )}
          </Button>

          <Button size="sm" className="relative bg-green-600 hover:bg-green-700">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Cart
            {cart.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {cart.length}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <Card className="mb-6 border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="text-lg text-green-800">Your Cart</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {cart.map((meal, index) => (
                <div key={`${meal.id}-${index}`} className="flex justify-between items-center">
                  <span className="text-sm">{meal.name}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">${meal.price}</span>
                    <Button size="sm" variant="ghost" onClick={() => removeFromCart(meal.id)} className="h-6 w-6 p-0">
                      ×
                    </Button>
                  </div>
                </div>
              ))}
              <div className="border-t pt-2 flex justify-between items-center font-medium">
                <span>Total: ${cartTotal.toFixed(2)}</span>
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Checkout
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="recommendations" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          <TabsTrigger value="profile">Your Profile</TabsTrigger>
          <TabsTrigger value="orders">Order History</TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations">
          <MealRecommendations
            user={user}
            onAddToCart={addToCart}
            onToggleFavorite={toggleFavorite}
            favorites={favorites}
          />
        </TabsContent>

        <TabsContent value="profile">
          <UserProfileCard user={user} onEdit={onEditProfile} />
        </TabsContent>

        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Order History</CardTitle>
              <CardDescription>Your recent meal orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No orders yet. Start by adding some meals to your cart!</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
