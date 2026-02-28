"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Star, Clock, Heart, Plus, Leaf, Flame, ChefHat, SlidersHorizontal } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Sample meal data
const allMeals = [
  {
    id: "1",
    name: "Grilled Chicken Bowl",
    description: "High-protein bowl with quinoa and roasted vegetables",
    image: "/placeholder.svg?height=200&width=300",
    price: 14.99,
    rating: 4.8,
    cookTime: "25 min",
    cuisine: "American",
    tags: ["High Protein", "Gluten-Free"],
    isVeg: false,
    isSpicy: false,
    isBestSeller: true,
    calories: 450,
    category: "Bowls",
  },
  {
    id: "2",
    name: "Mediterranean Salmon",
    description: "Omega-3 rich salmon with herbs and vegetables",
    image: "/placeholder.svg?height=200&width=300",
    price: 18.99,
    rating: 4.9,
    cookTime: "30 min",
    cuisine: "Mediterranean",
    tags: ["Heart Healthy", "Omega-3"],
    isVeg: false,
    isSpicy: false,
    isBestSeller: false,
    calories: 520,
    category: "Seafood",
  },
  {
    id: "3",
    name: "Vegan Buddha Bowl",
    description: "Plant-based protein with tahini dressing",
    image: "/placeholder.svg?height=200&width=300",
    price: 12.99,
    rating: 4.7,
    cookTime: "20 min",
    cuisine: "Asian",
    tags: ["Vegan", "High Fiber"],
    isVeg: true,
    isSpicy: false,
    isBestSeller: true,
    calories: 380,
    category: "Bowls",
  },
  {
    id: "4",
    name: "Spicy Thai Curry",
    description: "Authentic Thai curry with coconut milk",
    image: "/placeholder.svg?height=200&width=300",
    price: 15.99,
    rating: 4.6,
    cookTime: "35 min",
    cuisine: "Thai",
    tags: ["Spicy", "Authentic"],
    isVeg: true,
    isSpicy: true,
    isBestSeller: false,
    calories: 420,
    category: "Curry",
  },
  {
    id: "5",
    name: "Classic Caesar Salad",
    description: "Fresh romaine with parmesan and croutons",
    image: "/placeholder.svg?height=200&width=300",
    price: 9.99,
    rating: 4.4,
    cookTime: "10 min",
    cuisine: "American",
    tags: ["Fresh", "Light"],
    isVeg: true,
    isSpicy: false,
    isBestSeller: false,
    calories: 280,
    category: "Salads",
  },
  {
    id: "6",
    name: "Beef Stir Fry",
    description: "Tender beef with mixed vegetables",
    image: "/placeholder.svg?height=200&width=300",
    price: 16.99,
    rating: 4.5,
    cookTime: "25 min",
    cuisine: "Chinese",
    tags: ["High Protein", "Savory"],
    isVeg: false,
    isSpicy: false,
    isBestSeller: false,
    calories: 480,
    category: "Stir Fry",
  },
]

const categories = ["All", "Bowls", "Salads", "Curry", "Seafood", "Stir Fry"]
const cuisines = ["All", "American", "Asian", "Chinese", "Mediterranean", "Thai", "Indian"]
const dietaryFilters = ["Vegetarian", "Vegan", "Gluten-Free", "Keto", "High Protein"]

export default function MenuPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedCuisine, setSelectedCuisine] = useState("All")
  const [selectedDietary, setSelectedDietary] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState("All")
  const [sortBy, setSortBy] = useState("popular")
  const [showFilters, setShowFilters] = useState(false)
  const [cart, setCart] = useState<string[]>([])
  const [favorites, setFavorites] = useState<string[]>([])

  // Filter meals based on selected criteria
  const filteredMeals = allMeals.filter((meal) => {
    const matchesSearch =
      meal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meal.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || meal.category === selectedCategory
    const matchesCuisine = selectedCuisine === "All" || meal.cuisine === selectedCuisine
    const matchesDietary = selectedDietary.length === 0 || selectedDietary.some((diet) => meal.tags.includes(diet))

    let matchesPrice = true
    if (priceRange === "Under $15") matchesPrice = meal.price < 15
    else if (priceRange === "$15-$20") matchesPrice = meal.price >= 15 && meal.price <= 20
    else if (priceRange === "Over $20") matchesPrice = meal.price > 20

    return matchesSearch && matchesCategory && matchesCuisine && matchesDietary && matchesPrice
  })

  // Sort meals
  const sortedMeals = [...filteredMeals].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "time":
        return Number.parseInt(a.cookTime) - Number.parseInt(b.cookTime)
      default:
        return b.isBestSeller ? 1 : -1
    }
  })

  const toggleDietaryFilter = (filter: string) => {
    setSelectedDietary((prev) => (prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]))
  }

  const addToCart = (mealId: string) => {
    setCart((prev) => [...prev, mealId])
  }

  const toggleFavorite = (mealId: string) => {
    setFavorites((prev) => (prev.includes(mealId) ? prev.filter((id) => id !== mealId) : [...prev, mealId]))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-green-600">
              Clutchin
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/cart">
                <Button variant="outline" size="sm">
                  Cart ({cart.length})
                </Button>
              </Link>
              <Link href="/login">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Our Menu</h1>
          <p className="text-gray-600">Discover delicious meals crafted for your dietary needs</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          {/* Search Bar */}
          <div className="flex gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search meals, ingredients, or cuisines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="flex items-center">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Quick Category Filters */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-green-600 hover:bg-green-700" : ""}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="border-t pt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Cuisine Filter */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Cuisine</Label>
                <Select value={selectedCuisine} onValueChange={setSelectedCuisine}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {cuisines.map((cuisine) => (
                      <SelectItem key={cuisine} value={cuisine}>
                        {cuisine}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Price Range</Label>
                <Select value={priceRange} onValueChange={setPriceRange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Prices</SelectItem>
                    <SelectItem value="Under $15">Under $15</SelectItem>
                    <SelectItem value="$15-$20">$15 - $20</SelectItem>
                    <SelectItem value="Over $20">Over $20</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Sort By */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Sort By</Label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="time">Prep Time</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Dietary Filters */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Dietary</Label>
                <div className="space-y-2">
                  {dietaryFilters.slice(0, 3).map((filter) => (
                    <div key={filter} className="flex items-center space-x-2">
                      <Checkbox
                        id={filter}
                        checked={selectedDietary.includes(filter)}
                        onCheckedChange={() => toggleDietaryFilter(filter)}
                      />
                      <Label htmlFor={filter} className="text-sm">
                        {filter}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {sortedMeals.length} of {allMeals.length} meals
          </p>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>View:</span>
            <Button variant="outline" size="sm">
              Grid
            </Button>
            <Button variant="ghost" size="sm">
              List
            </Button>
          </div>
        </div>

        {/* Meals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedMeals.map((meal) => (
            <Card key={meal.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <Image
                  src={meal.image || "/placeholder.svg"}
                  alt={meal.name}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 left-2 flex gap-1">
                  {meal.isBestSeller && <Badge className="bg-orange-500">Best Seller</Badge>}
                  {meal.isVeg && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      <Leaf className="h-3 w-3 mr-1" />
                      Veg
                    </Badge>
                  )}
                  {meal.isSpicy && (
                    <Badge variant="secondary" className="bg-red-100 text-red-800">
                      <Flame className="h-3 w-3 mr-1" />
                      Spicy
                    </Badge>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-2 right-2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
                  onClick={() => toggleFavorite(meal.id)}
                >
                  <Heart className={`h-4 w-4 ${favorites.includes(meal.id) ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
              </div>

              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg">{meal.name}</h3>
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                    {meal.rating}
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{meal.description}</p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {meal.cookTime}
                  </div>
                  <div className="flex items-center">
                    <ChefHat className="h-4 w-4 mr-1" />
                    {meal.cuisine}
                  </div>
                  <span>{meal.calories} cal</span>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {meal.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-green-600">${meal.price}</span>
                  <div className="flex space-x-2">
                    <Link href={`/meal/${meal.id}`}>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </Link>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => addToCart(meal.id)}>
                      <Plus className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {sortedMeals.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No meals found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters or search terms</p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("All")
                setSelectedCuisine("All")
                setSelectedDietary([])
                setPriceRange("All")
              }}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
