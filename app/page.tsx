"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Star, Clock, Heart, ChefHat, Leaf, Flame } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Types
interface Meal {
  id: string
  name: string
  description: string
  image: string
  price: number
  rating: number
  cookTime: string
  cuisine: string
  tags: string[]
  isVeg: boolean
  isSpicy: boolean
  isBestSeller: boolean
  calories: number
}

// Sample data
const featuredMeals: Meal[] = [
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
  },
]

const cuisineCategories = [
  { name: "Indian", icon: "🍛", count: 45 },
  { name: "Italian", icon: "🍝", count: 32 },
  { name: "Chinese", icon: "🥢", count: 28 },
  { name: "Mexican", icon: "🌮", count: 24 },
  { name: "Thai", icon: "🍜", count: 18 },
  { name: "American", icon: "🍔", count: 35 },
]

// Navigation Component
function Navigation() {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-2xl font-bold text-green-600">
              Clutchin
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link href="/menu" className="text-gray-700 hover:text-green-600">
                Menu
              </Link>
              <Link href="/meal-planner" className="text-gray-700 hover:text-green-600">
                Meal Planner
              </Link>
              <Link href="/subscriptions" className="text-gray-700 hover:text-green-600">
                Subscriptions
              </Link>
              <Link href="/offers" className="text-gray-700 hover:text-green-600">
                Offers
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="h-4 w-4 mr-1" />
              <span>New York, NY</span>
            </div>
            <Link href="/cart">
              <Button variant="outline" size="sm">
                Cart (0)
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
  )
}

// Hero Section
function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-green-50 to-blue-50 py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Personalized Meals, <span className="text-green-600">Delivered Fresh</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          AI-powered meal recommendations based on your health goals, dietary preferences, and allergies. Safe,
          delicious, and perfectly matched to your needs.
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input placeholder="Search for meals, cuisines, or ingredients..." className="pl-10 h-12 text-lg" />
            </div>
            <Button size="lg" className="bg-green-600 hover:bg-green-700 px-8">
              Search
            </Button>
          </div>
        </div>

        <div className="flex justify-center space-x-4">
          <Link href="/meal-planner">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              Start Meal Planning
            </Button>
          </Link>
          <Link href="/menu">
            <Button size="lg" variant="outline">
              Browse Menu
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

// Cuisine Categories
function CuisineCategories() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Popular Cuisines</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {cuisineCategories.map((cuisine) => (
            <Link key={cuisine.name} href={`/menu?cuisine=${cuisine.name.toLowerCase()}`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer text-center p-4">
                <div className="text-4xl mb-2">{cuisine.icon}</div>
                <h3 className="font-semibold">{cuisine.name}</h3>
                <p className="text-sm text-gray-500">{cuisine.count} meals</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// Featured Meals
function FeaturedMeals() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Meals</h2>
          <Link href="/menu">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredMeals.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
        </div>
      </div>
    </section>
  )
}

// Meal Card Component
function MealCard({ meal }: { meal: Meal }) {
  return (
    <Link href={`/meal/${meal.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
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
          <Button variant="ghost" size="sm" className="absolute top-2 right-2 h-8 w-8 p-0 bg-white/80 hover:bg-white">
            <Heart className="h-4 w-4" />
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
            <Button size="sm" className="bg-green-600 hover:bg-green-700">
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

// How It Works Section
function HowItWorks() {
  const steps = [
    {
      step: "1",
      title: "Tell Us About You",
      description: "Share your dietary preferences, allergies, and health goals",
      icon: "👤",
    },
    {
      step: "2",
      title: "Get Personalized Recommendations",
      description: "Our AI suggests meals perfectly matched to your needs",
      icon: "🧠",
    },
    {
      step: "3",
      title: "Order & Enjoy",
      description: "Fresh meals prepared by local kitchens and delivered to you",
      icon: "🚚",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">How Clutchin Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.step} className="text-center">
              <div className="text-6xl mb-4">{step.icon}</div>
              <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {step.step}
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-green-400 mb-4">Clutchin</h3>
            <p className="text-gray-300">
              Personalized meal delivery powered by AI. Healthy, delicious, and perfectly matched to your needs.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/menu" className="hover:text-green-400">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/meal-planner" className="hover:text-green-400">
                  Meal Planner
                </Link>
              </li>
              <li>
                <Link href="/subscriptions" className="hover:text-green-400">
                  Subscriptions
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-green-400">
                  Offers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/help" className="hover:text-green-400">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-green-400">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-green-400">
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-green-400">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">For Restaurants</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/partner" className="hover:text-green-400">
                  Become a Partner
                </Link>
              </li>
              <li>
                <Link href="/kitchen-dashboard" className="hover:text-green-400">
                  Kitchen Dashboard
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-green-400">
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Clutchin. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

// Main Home Page Component
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <CuisineCategories />
      <FeaturedMeals />
      <HowItWorks />
      <Footer />
    </div>
  )
}
