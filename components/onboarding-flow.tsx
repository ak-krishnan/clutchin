"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import type { UserProfile } from "@/types/user"
import { ChevronLeft, ChevronRight, User, Target, AlertTriangle, Utensils, DollarSign } from "lucide-react"

interface OnboardingFlowProps {
  onComplete: (profile: UserProfile) => void
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    healthGoals: [],
    dietaryRestrictions: [],
    allergies: [],
    cuisinePreferences: [],
  })

  const steps = [
    { title: "Personal Info", icon: User },
    { title: "Health Goals", icon: Target },
    { title: "Allergies & Restrictions", icon: AlertTriangle },
    { title: "Food Preferences", icon: Utensils },
    { title: "Plan & Budget", icon: DollarSign },
  ]

  const healthGoalOptions = [
    "Weight Loss",
    "Weight Gain",
    "Muscle Building",
    "Heart Health",
    "Diabetes Management",
    "General Wellness",
    "Energy Boost",
    "Better Sleep",
  ]

  const dietaryRestrictionOptions = [
    "Vegetarian",
    "Vegan",
    "Keto",
    "Paleo",
    "Low Carb",
    "Low Fat",
    "Gluten-Free",
    "Dairy-Free",
    "Mediterranean",
    "Intermittent Fasting",
  ]

  const allergenOptions = [
    "Nuts",
    "Peanuts",
    "Dairy",
    "Eggs",
    "Fish",
    "Shellfish",
    "Soy",
    "Gluten",
    "Sesame",
    "Sulfites",
  ]

  const cuisineOptions = [
    "Indian",
    "Italian",
    "Chinese",
    "Mexican",
    "Thai",
    "Japanese",
    "Mediterranean",
    "American",
    "Korean",
    "Vietnamese",
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete(profile as UserProfile)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }))
  }

  const toggleArrayItem = (array: string[], item: string) => {
    return array.includes(item) ? array.filter((i) => i !== item) : [...array, item]
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return profile.name && profile.age && profile.gender && profile.activityLevel
      case 1:
        return profile.healthGoals && profile.healthGoals.length > 0
      case 2:
        return true // Optional step
      case 3:
        return profile.cuisinePreferences && profile.cuisinePreferences.length > 0
      case 4:
        return profile.budget && profile.mealsPerWeek
      default:
        return false
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.name || ""}
                onChange={(e) => updateProfile({ name: e.target.value })}
                placeholder="Enter your full name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                value={profile.age || ""}
                onChange={(e) => updateProfile({ age: Number.parseInt(e.target.value) })}
                placeholder="Enter your age"
                min="18"
                max="100"
              />
            </div>

            <div className="space-y-3">
              <Label>Gender</Label>
              <RadioGroup value={profile.gender} onValueChange={(value) => updateProfile({ gender: value as any })}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female">Female</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="other" id="other" />
                  <Label htmlFor="other">Other</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Activity Level</Label>
              <RadioGroup
                value={profile.activityLevel}
                onValueChange={(value) => updateProfile({ activityLevel: value as any })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sedentary" id="sedentary" />
                  <Label htmlFor="sedentary">Sedentary (little to no exercise)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="light" id="light" />
                  <Label htmlFor="light">Light (1-3 days/week)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="moderate" id="moderate" />
                  <Label htmlFor="moderate">Moderate (3-5 days/week)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="active" id="active" />
                  <Label htmlFor="active">Active (6-7 days/week)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="very-active" id="very-active" />
                  <Label htmlFor="very-active">Very Active (2x/day or intense)</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        )

      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-3">
              <Label>What are your health goals? (Select all that apply)</Label>
              <div className="grid grid-cols-2 gap-3">
                {healthGoalOptions.map((goal) => (
                  <div key={goal} className="flex items-center space-x-2">
                    <Checkbox
                      id={goal}
                      checked={profile.healthGoals?.includes(goal)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateProfile({
                            healthGoals: [...(profile.healthGoals || []), goal],
                          })
                        } else {
                          updateProfile({
                            healthGoals: profile.healthGoals?.filter((g) => g !== goal),
                          })
                        }
                      }}
                    />
                    <Label htmlFor={goal} className="text-sm">
                      {goal}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Dietary Restrictions (Optional)</Label>
              <div className="grid grid-cols-2 gap-3">
                {dietaryRestrictionOptions.map((restriction) => (
                  <div key={restriction} className="flex items-center space-x-2">
                    <Checkbox
                      id={restriction}
                      checked={profile.dietaryRestrictions?.includes(restriction)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateProfile({
                            dietaryRestrictions: [...(profile.dietaryRestrictions || []), restriction],
                          })
                        } else {
                          updateProfile({
                            dietaryRestrictions: profile.dietaryRestrictions?.filter((r) => r !== restriction),
                          })
                        }
                      }}
                    />
                    <Label htmlFor={restriction} className="text-sm">
                      {restriction}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label>Food Allergies (Important for your safety)</Label>
              <div className="grid grid-cols-2 gap-3">
                {allergenOptions.map((allergen) => (
                  <div key={allergen} className="flex items-center space-x-2">
                    <Checkbox
                      id={allergen}
                      checked={profile.allergies?.includes(allergen)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateProfile({
                            allergies: [...(profile.allergies || []), allergen],
                          })
                        } else {
                          updateProfile({
                            allergies: profile.allergies?.filter((a) => a !== allergen),
                          })
                        }
                      }}
                    />
                    <Label htmlFor={allergen} className="text-sm font-medium text-red-700">
                      {allergen}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-3">
              <Label>Cuisine Preferences (Select your favorites)</Label>
              <div className="grid grid-cols-2 gap-3">
                {cuisineOptions.map((cuisine) => (
                  <div key={cuisine} className="flex items-center space-x-2">
                    <Checkbox
                      id={cuisine}
                      checked={profile.cuisinePreferences?.includes(cuisine)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateProfile({
                            cuisinePreferences: [...(profile.cuisinePreferences || []), cuisine],
                          })
                        } else {
                          updateProfile({
                            cuisinePreferences: profile.cuisinePreferences?.filter((c) => c !== cuisine),
                          })
                        }
                      }}
                    />
                    <Label htmlFor={cuisine} className="text-sm">
                      {cuisine}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Budget Range</Label>
              <RadioGroup value={profile.budget} onValueChange={(value) => updateProfile({ budget: value as any })}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="budget" id="budget" />
                  <Label htmlFor="budget">Budget ($8-12 per meal)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="standard" id="standard" />
                  <Label htmlFor="standard">Standard ($12-18 per meal)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="premium" id="premium" />
                  <Label htmlFor="premium">Premium ($18-25 per meal)</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label htmlFor="meals">Meals per week</Label>
              <Select
                value={profile.mealsPerWeek?.toString()}
                onValueChange={(value) => updateProfile({ mealsPerWeek: Number.parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select meals per week" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 meals/week</SelectItem>
                  <SelectItem value="5">5 meals/week</SelectItem>
                  <SelectItem value="7">7 meals/week</SelectItem>
                  <SelectItem value="10">10 meals/week</SelectItem>
                  <SelectItem value="14">14 meals/week</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold text-green-700">
                Welcome to Clutchin
              </CardTitle>
              <CardDescription>
                Let's personalize your meal experience
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              {steps[currentStep].icon && (\
                <steps[currentStep].icon className="h-6 w-6 text-green-600" />
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Step {currentStep + 1} of {steps.length}</span>
              <span>{steps[currentStep].title}</span>
            </div>
            <Progress value={(currentStep + 1) / steps.length * 100} className="h-2" />
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {renderStep()}

          <div className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!isStepValid()}
              className="bg-green-600 hover:bg-green-700"
            >
              {currentStep === steps.length - 1 ? 'Complete Setup' : 'Next'}
              {currentStep !== steps.length - 1 && <ChevronRight className="h-4 w-4 ml-2" />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
