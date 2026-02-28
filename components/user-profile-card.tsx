"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { UserProfile } from "@/types/user"
import { Edit, User, Target, AlertTriangle, Utensils, DollarSign } from "lucide-react"

interface UserProfileCardProps {
  user: UserProfile
  onEdit: () => void
}

export function UserProfileCard({ user, onEdit }: UserProfileCardProps) {
  const activityLevelLabels = {
    sedentary: "Sedentary",
    light: "Light Activity",
    moderate: "Moderate Activity",
    active: "Active",
    "very-active": "Very Active",
  }

  const budgetLabels = {
    budget: "Budget ($8-12)",
    standard: "Standard ($12-18)",
    premium: "Premium ($18-25)",
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Personal Information
              </CardTitle>
              <CardDescription>Your basic profile details</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={onEdit}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Name</label>
              <p className="font-medium">{user.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Age</label>
              <p className="font-medium">{user.age} years</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Gender</label>
              <p className="font-medium capitalize">{user.gender}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Activity Level</label>
              <p className="font-medium">{activityLevelLabels[user.activityLevel]}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="h-5 w-5 mr-2" />
            Health Goals
          </CardTitle>
          <CardDescription>What you're working towards</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {user.healthGoals.map((goal) => (
              <Badge key={goal} variant="secondary" className="bg-blue-100 text-blue-800">
                {goal}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2" />
            Dietary Restrictions & Allergies
          </CardTitle>
          <CardDescription>Important dietary information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-500 mb-2 block">Dietary Restrictions</label>
            <div className="flex flex-wrap gap-2">
              {user.dietaryRestrictions.length > 0 ? (
                user.dietaryRestrictions.map((restriction) => (
                  <Badge key={restriction} variant="outline" className="border-green-300 text-green-700">
                    {restriction}
                  </Badge>
                ))
              ) : (
                <span className="text-gray-500 text-sm">None specified</span>
              )}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-500 mb-2 block">Food Allergies</label>
            <div className="flex flex-wrap gap-2">
              {user.allergies.length > 0 ? (
                user.allergies.map((allergy) => (
                  <Badge key={allergy} variant="destructive" className="bg-red-100 text-red-800 border-red-300">
                    {allergy}
                  </Badge>
                ))
              ) : (
                <span className="text-gray-500 text-sm">None specified</span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Utensils className="h-5 w-5 mr-2" />
            Food Preferences
          </CardTitle>
          <CardDescription>Your favorite cuisines</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {user.cuisinePreferences.map((cuisine) => (
              <Badge key={cuisine} variant="secondary" className="bg-orange-100 text-orange-800">
                {cuisine}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <DollarSign className="h-5 w-5 mr-2" />
            Subscription Plan
          </CardTitle>
          <CardDescription>Your current meal plan settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Budget Range</label>
              <p className="font-medium">{budgetLabels[user.budget]}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Meals per Week</label>
              <p className="font-medium">{user.mealsPerWeek} meals</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
