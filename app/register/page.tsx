"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Upload, Users, UserCheck } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [registrationType, setRegistrationType] = useState<"client" | "writer">("client")
  const [formData, setFormData] = useState({
    // Common fields
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",

    // Client-specific fields
    medicalCertificate: null as File | null,
    disability: "",
    examDetails: "",

    // Writer-specific fields
    education: "",
    languages: [] as string[],
    experience: "",
    resume: null as File | null,

    // Terms
    agreeToTerms: false,
  })

  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const type = searchParams.get("type")
    if (type === "writer" || type === "client") {
      setRegistrationType(type)
    }
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    setSuccess("")

    try {
      // Basic validation
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match")
        return
      }

      if (!formData.agreeToTerms) {
        setError("Please agree to the terms and conditions")
        return
      }

      // Type-specific validation
      if (registrationType === "client") {
        if (!formData.medicalCertificate) {
          setError("Medical certificate is required for client registration")
          return
        }
      } else if (registrationType === "writer") {
        if (!formData.resume) {
          setError("Resume is required for writer registration")
          return
        }
        if (formData.languages.length < 2) {
          setError("Please select at least 2 languages")
          return
        }
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setSuccess("Registration successful! Please check your email for verification.")

      // Redirect after success
      setTimeout(() => {
        router.push("/login")
      }, 2000)
    } catch (err) {
      setError("Registration failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0] || null
    setFormData((prev) => ({
      ...prev,
      [fieldName]: file,
    }))
  }

  const handleLanguageToggle = (language: string) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.includes(language)
        ? prev.languages.filter((l) => l !== language)
        : [...prev.languages, language],
    }))
  }

  const availableLanguages = [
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
  ]

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>

        <Card className="border-border">
          <CardHeader className="text-center">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-primary-foreground font-bold text-lg">EA</span>
            </div>
            <CardTitle className="font-serif text-2xl">Join ExamAssist</CardTitle>
            <CardDescription>Create your account to get started</CardDescription>

            {/* Registration Type Selector */}
            <div className="flex gap-2 mt-4">
              <Button
                type="button"
                variant={registrationType === "client" ? "default" : "outline"}
                onClick={() => setRegistrationType("client")}
                className="flex-1"
              >
                <Users className="w-4 h-4 mr-2" />I Need Services
              </Button>
              <Button
                type="button"
                variant={registrationType === "writer" ? "default" : "outline"}
                onClick={() => setRegistrationType("writer")}
                className="flex-1"
              >
                <UserCheck className="w-4 h-4 mr-2" />I Want to Help
              </Button>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert className="border-green-200 bg-green-50 text-green-800">
                  <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}

              {/* Common Fields */}
              <div className="space-y-4">
                <h3 className="font-serif font-semibold text-lg">Personal Information</h3>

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

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Password *</Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                      className="bg-input"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password *</Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                      className="bg-input"
                    />
                  </div>
                </div>
              </div>

              {/* Client-specific fields */}
              {registrationType === "client" && (
                <div className="space-y-4">
                  <h3 className="font-serif font-semibold text-lg">Service Requirements</h3>

                  <div className="space-y-2">
                    <Label htmlFor="disability">Disability/Condition Details *</Label>
                    <Textarea
                      id="disability"
                      name="disability"
                      placeholder="Please describe your condition and how it affects your ability to write exams"
                      value={formData.disability}
                      onChange={handleInputChange}
                      required
                      className="bg-input min-h-[100px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="examDetails">Exam Details</Label>
                    <Textarea
                      id="examDetails"
                      name="examDetails"
                      placeholder="Provide details about upcoming exams you need assistance with"
                      value={formData.examDetails}
                      onChange={handleInputChange}
                      className="bg-input min-h-[80px]"
                    />
                  </div>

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
                </div>
              )}

              {/* Writer-specific fields */}
              {registrationType === "writer" && (
                <div className="space-y-4">
                  <h3 className="font-serif font-semibold text-lg">Professional Information</h3>

                  <div className="space-y-2">
                    <Label htmlFor="education">Education Level *</Label>
                    <Select onValueChange={(value) => setFormData((prev) => ({ ...prev, education: value }))}>
                      <SelectTrigger className="bg-input">
                        <SelectValue placeholder="Select your highest education" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12th">12th Pass</SelectItem>
                        <SelectItem value="diploma">Diploma</SelectItem>
                        <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                        <SelectItem value="master">Master's Degree</SelectItem>
                        <SelectItem value="phd">PhD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Languages (Select at least 2) *</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {availableLanguages.map((language) => (
                        <div key={language} className="flex items-center space-x-2">
                          <Checkbox
                            id={language}
                            checked={formData.languages.includes(language)}
                            onCheckedChange={() => handleLanguageToggle(language)}
                          />
                          <Label htmlFor={language} className="text-sm">
                            {language}
                          </Label>
                        </div>
                      ))}
                    </div>
                    {formData.languages.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {formData.languages.map((lang) => (
                          <Badge key={lang} variant="secondary" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Relevant Experience</Label>
                    <Textarea
                      id="experience"
                      name="experience"
                      placeholder="Describe any relevant experience in writing, tutoring, or assisting others"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="bg-input min-h-[80px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="resume">Resume/CV *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">Upload your resume (PDF, DOC, DOCX)</p>
                      <Input
                        id="resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => handleFileChange(e, "resume")}
                        className="bg-input"
                      />
                      {formData.resume && (
                        <p className="text-sm text-primary mt-2">File selected: {formData.resume.name}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Terms and Submit */}
              <div className="space-y-4">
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
                    and{" "}
                    <Link href="/privacy" className="text-primary hover:underline">
                      Privacy Policy
                    </Link>
                  </Label>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Creating Account..." : "Create Account"}
                </Button>
              </div>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:underline font-medium">
                  Sign in here
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
