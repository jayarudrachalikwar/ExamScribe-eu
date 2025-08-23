"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { Calculator, Plane, Home, ArrowLeft, Info, CheckCircle } from "lucide-react"
import Link from "next/link"

interface PricingData {
  examType: string
  duration: number
  subjects: string[]
  location: string
  numberOfExams: number
  urgency: string
  travelRequired: boolean
  accommodationNeeded: boolean
  writerExperience: string
  languageRequirement: string
}

const examTypes = [
  { value: "board", label: "Board Exams (10th/12th)", baseRate: 900 },
  { value: "engineering", label: "Engineering Entrance", baseRate: 1200 },
  { value: "medical", label: "Medical Entrance", baseRate: 1500 },
  { value: "university", label: "University Exams", baseRate: 1000 },
  { value: "competitive", label: "Competitive Exams", baseRate: 1400 },
  { value: "professional", label: "Professional Certification", baseRate: 1600 },
]

const subjects = [
  { value: "mathematics", label: "Mathematics", complexity: 1.1 },
  { value: "physics", label: "Physics", complexity: 1.1 },
  { value: "chemistry", label: "Chemistry", complexity: 1.1 },
  { value: "biology", label: "Biology", complexity: 1.05 },
  { value: "english", label: "English", complexity: 1.0 },
  { value: "hindi", label: "Hindi", complexity: 1.0 },
  { value: "history", label: "History", complexity: 1.0 },
  { value: "geography", label: "Geography", complexity: 1.0 },
  { value: "economics", label: "Economics", complexity: 1.05 },
  { value: "accountancy", label: "Accountancy", complexity: 1.05 },
  { value: "business", label: "Business Studies", complexity: 1.0 },
  { value: "computer", label: "Computer Science", complexity: 1.15 },
]

const locations = [
  { state: "Maharashtra", cities: ["Mumbai", "Pune", "Nagpur", "Nashik"], tier: 1 },
  { state: "Delhi", cities: ["New Delhi", "Gurgaon", "Noida", "Faridabad"], tier: 1 },
  { state: "Karnataka", cities: ["Bangalore", "Mysore", "Hubli", "Mangalore"], tier: 1 },
  { state: "Tamil Nadu", cities: ["Chennai", "Coimbatore", "Madurai", "Salem"], tier: 1 },
  { state: "West Bengal", cities: ["Kolkata", "Durgapur", "Siliguri", "Asansol"], tier: 2 },
  { state: "Gujarat", cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"], tier: 2 },
  { state: "Rajasthan", cities: ["Jaipur", "Jodhpur", "Udaipur", "Kota"], tier: 2 },
  { state: "Uttar Pradesh", cities: ["Lucknow", "Kanpur", "Agra", "Varanasi"], tier: 2 },
  { state: "Telangana", cities: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"], tier: 1 },
  { state: "Kerala", cities: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur"], tier: 2 },
]

export default function PricingCalculatorPage() {
  const [pricingData, setPricingData] = useState<PricingData>({
    examType: "",
    duration: 3,
    subjects: [],
    location: "",
    numberOfExams: 1,
    urgency: "normal",
    travelRequired: false,
    accommodationNeeded: false,
    writerExperience: "standard",
    languageRequirement: "english",
  })

  const [estimatedCost, setEstimatedCost] = useState(0)
  const [costBreakdown, setCostBreakdown] = useState({
    baseCost: 0,
    durationMultiplier: 0,
    subjectComplexity: 0,
    locationTier: 0,
    urgencyFee: 0,
    experienceFee: 0,
    travelCost: 0,
    accommodationCost: 0,
    multiExamDiscount: 0,
  })

  const calculatePricing = () => {
    if (!pricingData.examType) {
      setEstimatedCost(0)
      return
    }

    const examTypeData = examTypes.find((type) => type.value === pricingData.examType)
    if (!examTypeData) return

    const baseCost = examTypeData.baseRate

    // Duration multiplier
    const durationMultiplier = pricingData.duration > 3 ? (pricingData.duration - 3) * 0.1 : 0
    const durationCost = baseCost * durationMultiplier

    // Subject complexity
    const selectedSubjects = subjects.filter((subject) => pricingData.subjects.includes(subject.value))
    const avgComplexity =
      selectedSubjects.length > 0
        ? selectedSubjects.reduce((sum, subject) => sum + subject.complexity, 0) / selectedSubjects.length
        : 1
    const subjectComplexityCost = baseCost * (avgComplexity - 1)

    // Location tier
    const locationData = locations.find(
      (loc) =>
        loc.cities.some((city) => pricingData.location.includes(city)) || pricingData.location.includes(loc.state),
    )
    const locationMultiplier = locationData?.tier === 1 ? 0.05 : locationData?.tier === 2 ? 0.02 : 0
    const locationCost = baseCost * locationMultiplier

    // Urgency fee
    const urgencyMultiplier = pricingData.urgency === "urgent" ? 0.2 : pricingData.urgency === "very-urgent" ? 0.35 : 0
    const urgencyCost = baseCost * urgencyMultiplier

    // Experience fee
    const experienceMultiplier =
      pricingData.writerExperience === "experienced" ? 0.15 : pricingData.writerExperience === "expert" ? 0.25 : 0
    const experienceCost = baseCost * experienceMultiplier

    // Travel and accommodation
    const travelCost = pricingData.travelRequired ? 800 : 0
    const accommodationCost = pricingData.accommodationNeeded ? 1200 : 0

    // Multi-exam discount
    const multiExamDiscount = pricingData.numberOfExams > 1 ? baseCost * 0.15 * (pricingData.numberOfExams - 1) : 0

    const totalBeforeMultiplication =
      baseCost + durationCost + subjectComplexityCost + locationCost + urgencyCost + experienceCost
    const totalWithExtras =
      totalBeforeMultiplication * pricingData.numberOfExams + travelCost + accommodationCost - multiExamDiscount

    setCostBreakdown({
      baseCost,
      durationMultiplier: durationCost,
      subjectComplexity: subjectComplexityCost,
      locationTier: locationCost,
      urgencyFee: urgencyCost,
      experienceFee: experienceCost,
      travelCost,
      accommodationCost,
      multiExamDiscount,
    })

    setEstimatedCost(Math.round(totalWithExtras))
  }

  useEffect(() => {
    calculatePricing()
  }, [pricingData])

  const handleSubjectToggle = (subjectValue: string) => {
    setPricingData((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subjectValue)
        ? prev.subjects.filter((s) => s !== subjectValue)
        : [...prev.subjects, subjectValue],
    }))
  }

  const getCityOptions = () => {
    return locations.flatMap((location) =>
      location.cities.map((city) => ({
        value: `${city}, ${location.state}`,
        label: `${city}, ${location.state}`,
        tier: location.tier,
      })),
    )
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>

        <div className="text-center mb-8">
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Exam Script - Pricing Calculator
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Get an instant estimate for your exam writing assistance service. Our transparent and affordable pricing is
            based on exam complexity, location, and specific requirements.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calculator Form */}
          <div className="lg:col-span-2">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="font-serif flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  Calculate Your Service Cost
                </CardTitle>
                <CardDescription>Fill in the details below to get an accurate pricing estimate</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Exam Type */}
                <div className="space-y-2">
                  <Label>Exam Type *</Label>
                  <Select onValueChange={(value) => setPricingData((prev) => ({ ...prev, examType: value }))}>
                    <SelectTrigger className="bg-input">
                      <SelectValue placeholder="Select exam type" />
                    </SelectTrigger>
                    <SelectContent>
                      {examTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center justify-between w-full">
                            <span>{type.label}</span>
                            <span className="text-sm text-muted-foreground ml-2">₹{type.baseRate}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Duration */}
                <div className="space-y-3">
                  <Label>Exam Duration: {pricingData.duration} hours</Label>
                  <Slider
                    value={[pricingData.duration]}
                    onValueChange={(value) => setPricingData((prev) => ({ ...prev, duration: value[0] }))}
                    max={6}
                    min={1}
                    step={0.5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>1 hour</span>
                    <span>6 hours</span>
                  </div>
                </div>

                {/* Subjects */}
                <div className="space-y-2">
                  <Label>Subjects *</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {subjects.map((subject) => (
                      <div key={subject.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={subject.value}
                          checked={pricingData.subjects.includes(subject.value)}
                          onCheckedChange={() => handleSubjectToggle(subject.value)}
                        />
                        <Label htmlFor={subject.value} className="text-sm">
                          {subject.label}
                          {subject.complexity > 1.1 && (
                            <Badge variant="secondary" className="ml-1 text-xs">
                              +{Math.round((subject.complexity - 1) * 100)}%
                            </Badge>
                          )}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label>Exam Location *</Label>
                  <Select onValueChange={(value) => setPricingData((prev) => ({ ...prev, location: value }))}>
                    <SelectTrigger className="bg-input">
                      <SelectValue placeholder="Select city and state" />
                    </SelectTrigger>
                    <SelectContent>
                      {getCityOptions().map((city) => (
                        <SelectItem key={city.value} value={city.value}>
                          <div className="flex items-center justify-between w-full">
                            <span>{city.label}</span>
                            <Badge variant={city.tier === 1 ? "default" : "secondary"} className="ml-2 text-xs">
                              Tier {city.tier}
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Number of Exams */}
                <div className="space-y-2">
                  <Label htmlFor="numberOfExams">Number of Exams</Label>
                  <Input
                    id="numberOfExams"
                    type="number"
                    min="1"
                    max="10"
                    value={pricingData.numberOfExams}
                    onChange={(e) =>
                      setPricingData((prev) => ({ ...prev, numberOfExams: Number.parseInt(e.target.value) || 1 }))
                    }
                    className="bg-input w-32"
                  />
                  {pricingData.numberOfExams > 1 && (
                    <p className="text-sm text-green-600">15% discount applied for multiple exams!</p>
                  )}
                </div>

                {/* Urgency */}
                <div className="space-y-2">
                  <Label>Urgency Level</Label>
                  <Select onValueChange={(value) => setPricingData((prev) => ({ ...prev, urgency: value }))}>
                    <SelectTrigger className="bg-input">
                      <SelectValue placeholder="Normal (no extra charge)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal - No extra charge</SelectItem>
                      <SelectItem value="urgent">Urgent (within 7 days) - +20%</SelectItem>
                      <SelectItem value="very-urgent">Very Urgent (within 3 days) - +35%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Writer Experience */}
                <div className="space-y-2">
                  <Label>Writer Experience Level</Label>
                  <Select onValueChange={(value) => setPricingData((prev) => ({ ...prev, writerExperience: value }))}>
                    <SelectTrigger className="bg-input">
                      <SelectValue placeholder="Standard" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard - No extra charge</SelectItem>
                      <SelectItem value="experienced">Experienced (3+ years) - +15%</SelectItem>
                      <SelectItem value="expert">Expert (5+ years) - +25%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Additional Services */}
                <div className="space-y-4">
                  <Label>Additional Services</Label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="travel"
                        checked={pricingData.travelRequired}
                        onCheckedChange={(checked) =>
                          setPricingData((prev) => ({ ...prev, travelRequired: checked as boolean }))
                        }
                      />
                      <Label htmlFor="travel" className="text-sm flex items-center gap-2">
                        <Plane className="w-4 h-4" />
                        Travel required (different city/state) - ₹800
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="accommodation"
                        checked={pricingData.accommodationNeeded}
                        onCheckedChange={(checked) =>
                          setPricingData((prev) => ({ ...prev, accommodationNeeded: checked as boolean }))
                        }
                      />
                      <Label htmlFor="accommodation" className="text-sm flex items-center gap-2">
                        <Home className="w-4 h-4" />
                        Accommodation needed for writer - ₹1,200
                      </Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pricing Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">Cost Estimate</CardTitle>
                  <CardDescription>Based on your requirements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold text-primary mb-2">₹{estimatedCost.toLocaleString()}</div>
                    <p className="text-sm text-muted-foreground">
                      {pricingData.numberOfExams > 1 && `For ${pricingData.numberOfExams} exams`}
                    </p>
                  </div>

                  {estimatedCost > 0 && (
                    <div className="space-y-3">
                      <Separator />
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Base cost</span>
                          <span>₹{costBreakdown.baseCost.toLocaleString()}</span>
                        </div>

                        {costBreakdown.durationMultiplier > 0 && (
                          <div className="flex justify-between text-muted-foreground">
                            <span>Duration ({pricingData.duration}h)</span>
                            <span>+₹{Math.round(costBreakdown.durationMultiplier).toLocaleString()}</span>
                          </div>
                        )}

                        {costBreakdown.subjectComplexity > 0 && (
                          <div className="flex justify-between text-muted-foreground">
                            <span>Subject complexity</span>
                            <span>+₹{Math.round(costBreakdown.subjectComplexity).toLocaleString()}</span>
                          </div>
                        )}

                        {costBreakdown.locationTier > 0 && (
                          <div className="flex justify-between text-muted-foreground">
                            <span>Location tier</span>
                            <span>+₹{Math.round(costBreakdown.locationTier).toLocaleString()}</span>
                          </div>
                        )}

                        {costBreakdown.urgencyFee > 0 && (
                          <div className="flex justify-between text-muted-foreground">
                            <span>Urgency fee</span>
                            <span>+₹{Math.round(costBreakdown.urgencyFee).toLocaleString()}</span>
                          </div>
                        )}

                        {costBreakdown.experienceFee > 0 && (
                          <div className="flex justify-between text-muted-foreground">
                            <span>Experience fee</span>
                            <span>+₹{Math.round(costBreakdown.experienceFee).toLocaleString()}</span>
                          </div>
                        )}

                        {pricingData.numberOfExams > 1 && (
                          <div className="flex justify-between text-muted-foreground">
                            <span>Multiple exams (×{pricingData.numberOfExams})</span>
                            <span>×{pricingData.numberOfExams}</span>
                          </div>
                        )}

                        {costBreakdown.travelCost > 0 && (
                          <div className="flex justify-between text-muted-foreground">
                            <span>Travel allowance</span>
                            <span>+₹{costBreakdown.travelCost.toLocaleString()}</span>
                          </div>
                        )}

                        {costBreakdown.accommodationCost > 0 && (
                          <div className="flex justify-between text-muted-foreground">
                            <span>Accommodation</span>
                            <span>+₹{costBreakdown.accommodationCost.toLocaleString()}</span>
                          </div>
                        )}

                        {costBreakdown.multiExamDiscount > 0 && (
                          <div className="flex justify-between text-green-600">
                            <span>Multi-exam discount (15%)</span>
                            <span>-₹{Math.round(costBreakdown.multiExamDiscount).toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 space-y-3">
                    <Button className="w-full" size="lg" asChild>
                      <Link href="/book-service">Book This Service</Link>
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent" asChild>
                      <Link href="/register?type=client">Create Account First</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Pricing Info */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="font-serif text-lg flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    Pricing Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>All prices include writer fees and basic coordination</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Medical certificate verification included</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>24/7 support during exam period</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Full refund if service cannot be provided</span>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <h4 className="font-semibold">Location Tiers:</h4>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <div>• Tier 1: Metro cities (+5%)</div>
                      <div>• Tier 2: Major cities (+2%)</div>
                      <div>• Tier 3: Other locations (base rate)</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
