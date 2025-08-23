"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ArrowLeft, CalendarIcon, Upload, CheckCircle, AlertCircle, Calculator } from "lucide-react"
import { format } from "date-fns"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface BookingFormData {
  // Personal Information
  fullName: string
  email: string
  phone: string

  // Exam Details
  examType: string
  examDate: Date | undefined
  examDuration: string
  subjects: string[]
  examLocation: string
  examCenter: string

  // Service Requirements
  disabilityDetails: string
  specificRequirements: string
  languagePreference: string
  writerGenderPreference: string

  // Documents
  medicalCertificate: File | null
  examAdmitCard: File | null

  // Booking Details
  numberOfExams: number
  accommodationNeeded: boolean
  travelRequired: boolean

  // Terms
  agreeToTerms: boolean
  agreeToVerification: boolean
}

const examTypes = [
  "Engineering Entrance (JEE, BITSAT, etc.)",
  "Medical Entrance (NEET, AIIMS, etc.)",
  "Board Exams (10th/12th)",
  "University Exams",
  "Competitive Exams (UPSC, SSC, etc.)",
  "Professional Certification",
  "Other",
]

const subjects = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Hindi",
  "History",
  "Geography",
  "Economics",
  "Political Science",
  "Accountancy",
  "Business Studies",
  "Computer Science",
  "Other",
]

const durations = ["1 hour", "1.5 hours", "2 hours", "2.5 hours", "3 hours", "3.5 hours", "4 hours", "4+ hours"]

const languages = [
  "English",
  "Hindi",
  "Telugu",
  "Tamil",
  "Bengali",
  "Marathi",
  "Gujarati",
  "Kannada",
  "Malayalam",
  "Punjabi",
  "Other",
]

export default function BookServicePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [estimatedCost, setEstimatedCost] = useState(0)
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: "",
    email: "",
    phone: "",
    examType: "",
    examDate: undefined,
    examDuration: "",
    subjects: [],
    examLocation: "",
    examCenter: "",
    disabilityDetails: "",
    specificRequirements: "",
    languagePreference: "",
    writerGenderPreference: "",
    medicalCertificate: null,
    examAdmitCard: null,
    numberOfExams: 1,
    accommodationNeeded: false,
    travelRequired: false,
    agreeToTerms: false,
    agreeToVerification: false,
  })

  const router = useRouter()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubjectToggle = (subject: string) => {
    setFormData((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter((s) => s !== subject)
        : [...prev.subjects, subject],
    }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0] || null
    setFormData((prev) => ({
      ...prev,
      [fieldName]: file,
    }))
  }

  const calculateEstimatedCost = () => {
    const baseCost = 2000 // Base cost per exam
    let totalCost = baseCost * formData.numberOfExams

    // Duration multiplier
    const durationHours = Number.parseFloat(formData.examDuration.split(" ")[0]) || 3
    if (durationHours > 3) {
      totalCost *= 1.2
    }

    // Subject complexity
    const complexSubjects = ["Mathematics", "Physics", "Chemistry", "Biology"]
    const hasComplexSubjects = formData.subjects.some((subject) => complexSubjects.includes(subject))
    if (hasComplexSubjects) {
      totalCost *= 1.1
    }

    // Travel and accommodation
    if (formData.travelRequired) {
      totalCost += 1500 // Travel allowance
    }
    if (formData.accommodationNeeded) {
      totalCost += 2000 // Accommodation cost
    }

    setEstimatedCost(Math.round(totalCost))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    setSuccess("")

    try {
      // Validation
      if (currentStep === 1) {
        if (!formData.fullName || !formData.email || !formData.phone) {
          setError("Please fill in all personal information fields")
          return
        }
      } else if (currentStep === 2) {
        if (!formData.examType || !formData.examDate || !formData.examDuration || formData.subjects.length === 0) {
          setError("Please complete all exam details")
          return
        }
      } else if (currentStep === 3) {
        if (!formData.disabilityDetails || !formData.medicalCertificate) {
          setError("Medical certificate and disability details are required")
          return
        }
      } else if (currentStep === 4) {
        if (!formData.agreeToTerms || !formData.agreeToVerification) {
          setError("Please agree to all terms and conditions")
          return
        }

        // Final submission
        await new Promise((resolve) => setTimeout(resolve, 2000))
        setSuccess("Booking request submitted successfully! You will receive confirmation within 24 hours.")

        setTimeout(() => {
          router.push("/dashboard")
        }, 3000)
        return
      }

      // Move to next step
      setCurrentStep((prev) => prev + 1)
      if (currentStep === 2) {
        calculateEstimatedCost()
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-serif font-semibold text-lg mb-4">Personal Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="bg-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="bg-input"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-input"
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-serif font-semibold text-lg mb-4">Exam Details</h3>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <Label>Exam Type *</Label>
                  <Select onValueChange={(value) => handleSelectChange("examType", value)}>
                    <SelectTrigger className="bg-input">
                      <SelectValue placeholder="Select exam type" />
                    </SelectTrigger>
                    <SelectContent>
                      {examTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Exam Duration *</Label>
                  <Select onValueChange={(value) => handleSelectChange("examDuration", value)}>
                    <SelectTrigger className="bg-input">
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      {durations.map((duration) => (
                        <SelectItem key={duration} value={duration}>
                          {duration}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <Label>Exam Date *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-input">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.examDate ? format(formData.examDate, "PPP") : "Select exam date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.examDate}
                      onSelect={(date) => setFormData((prev) => ({ ...prev, examDate: date }))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2 mb-4">
                <Label>Subjects *</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {subjects.map((subject) => (
                    <div key={subject} className="flex items-center space-x-2">
                      <Checkbox
                        id={subject}
                        checked={formData.subjects.includes(subject)}
                        onCheckedChange={() => handleSubjectToggle(subject)}
                      />
                      <Label htmlFor={subject} className="text-sm">
                        {subject}
                      </Label>
                    </div>
                  ))}
                </div>
                {formData.subjects.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {formData.subjects.map((subject) => (
                      <Badge key={subject} variant="secondary" className="text-xs">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="examLocation">Exam City/State *</Label>
                  <Input
                    id="examLocation"
                    name="examLocation"
                    placeholder="e.g., Mumbai, Maharashtra"
                    value={formData.examLocation}
                    onChange={handleInputChange}
                    className="bg-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="examCenter">Exam Center (if known)</Label>
                  <Input
                    id="examCenter"
                    name="examCenter"
                    placeholder="Exam center name or address"
                    value={formData.examCenter}
                    onChange={handleInputChange}
                    className="bg-input"
                  />
                </div>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-serif font-semibold text-lg mb-4">Service Requirements</h3>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="disabilityDetails">Disability/Condition Details *</Label>
                  <Textarea
                    id="disabilityDetails"
                    name="disabilityDetails"
                    placeholder="Please describe your condition and how it affects your ability to write exams"
                    value={formData.disabilityDetails}
                    onChange={handleInputChange}
                    required
                    className="bg-input min-h-[100px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specificRequirements">Specific Requirements</Label>
                  <Textarea
                    id="specificRequirements"
                    name="specificRequirements"
                    placeholder="Any specific requirements or preferences for the writing assistant"
                    value={formData.specificRequirements}
                    onChange={handleInputChange}
                    className="bg-input min-h-[80px]"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Language Preference</Label>
                    <Select onValueChange={(value) => handleSelectChange("languagePreference", value)}>
                      <SelectTrigger className="bg-input">
                        <SelectValue placeholder="Select preferred language" />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((language) => (
                          <SelectItem key={language} value={language}>
                            {language}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Writer Gender Preference</Label>
                    <Select onValueChange={(value) => handleSelectChange("writerGenderPreference", value)}>
                      <SelectTrigger className="bg-input">
                        <SelectValue placeholder="No preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="no-preference">No Preference</SelectItem>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="medicalCertificate">Medical Certificate *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Upload your medical certificate (PDF, JPG, PNG)
                      </p>
                      <Input
                        id="medicalCertificate"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange(e, "medicalCertificate")}
                        className="bg-input"
                      />
                      {formData.medicalCertificate && (
                        <p className="text-sm text-primary mt-2">File selected: {formData.medicalCertificate.name}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="examAdmitCard">Exam Admit Card (Optional)</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">Upload your exam admit card if available</p>
                      <Input
                        id="examAdmitCard"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange(e, "examAdmitCard")}
                        className="bg-input"
                      />
                      {formData.examAdmitCard && (
                        <p className="text-sm text-primary mt-2">File selected: {formData.examAdmitCard.name}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-serif font-semibold text-lg mb-4">Booking Summary & Confirmation</h3>

              {/* Booking Summary */}
              <Card className="border-border mb-6">
                <CardHeader>
                  <CardTitle className="font-serif flex items-center gap-2">
                    <Calculator className="w-5 h-5" />
                    Service Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Exam Details</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>Type: {formData.examType}</li>
                        <li>Date: {formData.examDate ? format(formData.examDate, "PPP") : "Not selected"}</li>
                        <li>Duration: {formData.examDuration}</li>
                        <li>Location: {formData.examLocation}</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Service Requirements</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>Subjects: {formData.subjects.join(", ")}</li>
                        <li>Language: {formData.languagePreference || "Not specified"}</li>
                        <li>Number of exams: {formData.numberOfExams}</li>
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Estimated Total Cost:</span>
                      <span className="text-2xl font-bold text-primary">₹{estimatedCost.toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      *Final cost may vary based on specific requirements and writer availability
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Additional Options */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="numberOfExams">Number of Exams</Label>
                  <Input
                    id="numberOfExams"
                    type="number"
                    min="1"
                    max="10"
                    value={formData.numberOfExams}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, numberOfExams: Number.parseInt(e.target.value) || 1 }))
                    }
                    className="bg-input w-32"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="travelRequired"
                      checked={formData.travelRequired}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({ ...prev, travelRequired: checked as boolean }))
                      }
                    />
                    <Label htmlFor="travelRequired" className="text-sm">
                      Travel required (writer needs to travel to different city/state) - Additional ₹1,500
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="accommodationNeeded"
                      checked={formData.accommodationNeeded}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({ ...prev, accommodationNeeded: checked as boolean }))
                      }
                    />
                    <Label htmlFor="accommodationNeeded" className="text-sm">
                      Accommodation needed for writer - Additional ₹2,000
                    </Label>
                  </div>
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="space-y-4 pt-4 border-t border-border">
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({ ...prev, agreeToTerms: checked as boolean }))
                    }
                  />
                  <Label htmlFor="terms" className="text-sm leading-relaxed">
                    I agree to the{" "}
                    <Link href="/terms" className="text-primary hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and understand the service conditions and payment terms.
                  </Label>
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="verification"
                    checked={formData.agreeToVerification}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({ ...prev, agreeToVerification: checked as boolean }))
                    }
                  />
                  <Label htmlFor="verification" className="text-sm leading-relaxed">
                    I consent to medical certificate verification and understand that my booking will be reviewed before
                    confirmation.
                  </Label>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>

        <Card className="border-border">
          <CardHeader className="text-center">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-primary-foreground font-bold text-lg">EA</span>
            </div>
            <CardTitle className="font-serif text-2xl">Book Exam Writing Service</CardTitle>
            <CardDescription>Complete the form below to request professional exam writing assistance</CardDescription>

            {/* Progress Indicator */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step < currentStep ? <CheckCircle className="w-4 h-4" /> : step}
                  </div>
                  {step < 4 && <div className={`w-8 h-0.5 mx-2 ${step < currentStep ? "bg-primary" : "bg-muted"}`} />}
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-8 mt-2 text-xs text-muted-foreground">
              <span className={currentStep >= 1 ? "text-primary" : ""}>Personal</span>
              <span className={currentStep >= 2 ? "text-primary" : ""}>Exam Details</span>
              <span className={currentStep >= 3 ? "text-primary" : ""}>Requirements</span>
              <span className={currentStep >= 4 ? "text-primary" : ""}>Confirmation</span>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="w-4 h-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert className="border-green-200 bg-green-50 text-green-800">
                  <CheckCircle className="w-4 h-4" />
                  <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}

              {renderStepContent()}

              <div className="flex justify-between pt-6 border-t border-border">
                {currentStep > 1 && (
                  <Button type="button" variant="outline" onClick={() => setCurrentStep((prev) => prev - 1)}>
                    Previous
                  </Button>
                )}
                <div className="ml-auto">
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? "Processing..." : currentStep === 4 ? "Submit Booking Request" : "Continue"}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
