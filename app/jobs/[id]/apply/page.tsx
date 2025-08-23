"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, MapPin, Calendar, Clock, Star, Upload, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function JobApplicationPage({ params }: { params: { id: string } }) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [formData, setFormData] = useState({
    coverLetter: "",
    experience: "",
    availability: "",
    portfolio: null as File | null,
    agreeToTerms: false,
    agreeToBackground: false,
  })
  const router = useRouter()

  // Mock job data (in real app, this would be fetched based on params.id)
  const jobData = {
    id: params.id,
    title: "Mathematics Exam Assistant - Engineering Entrance",
    location: "Mumbai, Maharashtra",
    examDate: "March 25, 2025",
    duration: "3 hours",
    subjects: ["Mathematics", "Physics"],
    languages: ["English", "Hindi"],
    requirements: ["12th Pass", "Engineering Background Preferred"],
    compensation: "₹2,500",
    urgency: "high",
    clientRating: 4.8,
    description: "Need assistance for engineering entrance exam. Client has mobility issues due to recent accident.",
    clientInfo: {
      name: "Rahul S.",
      rating: 4.8,
      completedJobs: 12,
      memberSince: "2023",
    },
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    setSuccess("")

    try {
      // Validation
      if (!formData.coverLetter.trim()) {
        setError("Cover letter is required")
        return
      }

      if (!formData.agreeToTerms) {
        setError("Please agree to the terms and conditions")
        return
      }

      if (!formData.agreeToBackground) {
        setError("Background check consent is required")
        return
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setSuccess("Application submitted successfully! You will be notified within 24 hours.")

      // Redirect after success
      setTimeout(() => {
        router.push("/jobs")
      }, 3000)
    } catch (err) {
      setError("Failed to submit application. Please try again.")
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setFormData((prev) => ({
      ...prev,
      portfolio: file,
    }))
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Job Details Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-border sticky top-8">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <CardTitle className="font-serif text-lg">{jobData.title}</CardTitle>
                  <Badge className={getUrgencyColor(jobData.urgency)}>{jobData.urgency}</Badge>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {jobData.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {jobData.examDate}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {jobData.duration}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Compensation</h4>
                    <div className="text-2xl font-bold text-primary">{jobData.compensation}</div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Subjects</h4>
                    <div className="flex flex-wrap gap-1">
                      {jobData.subjects.map((subject) => (
                        <Badge key={subject} variant="secondary" className="text-xs">
                          {subject}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Languages</h4>
                    <div className="flex flex-wrap gap-1">
                      {jobData.languages.map((language) => (
                        <Badge key={language} variant="outline" className="text-xs">
                          {language}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Client Information</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{jobData.clientInfo.name}</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs">{jobData.clientInfo.rating}</span>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {jobData.clientInfo.completedJobs} completed jobs • Member since{" "}
                        {jobData.clientInfo.memberSince}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Application Form */}
          <div className="lg:col-span-2">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Apply for this Position</CardTitle>
                <CardDescription>
                  Complete the application form below. All fields marked with * are required.
                </CardDescription>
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

                  <div className="space-y-2">
                    <Label htmlFor="coverLetter">Cover Letter *</Label>
                    <Textarea
                      id="coverLetter"
                      name="coverLetter"
                      placeholder="Explain why you're the right fit for this position. Mention your relevant experience, qualifications, and availability."
                      value={formData.coverLetter}
                      onChange={handleInputChange}
                      required
                      className="bg-input min-h-[120px]"
                    />
                    <p className="text-xs text-muted-foreground">
                      Tip: Mention your experience with the required subjects and languages.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Relevant Experience</Label>
                    <Textarea
                      id="experience"
                      name="experience"
                      placeholder="Describe any relevant experience in tutoring, writing assistance, or working with students with disabilities."
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="bg-input min-h-[100px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="availability">Availability Confirmation</Label>
                    <Textarea
                      id="availability"
                      name="availability"
                      placeholder="Confirm your availability for the exam date and any preparation meetings. Include travel arrangements if needed."
                      value={formData.availability}
                      onChange={handleInputChange}
                      className="bg-input min-h-[80px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="portfolio">Portfolio/Additional Documents (Optional)</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Upload any additional documents, certificates, or portfolio items
                      </p>
                      <Input
                        id="portfolio"
                        type="file"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        onChange={handleFileChange}
                        className="bg-input"
                      />
                      {formData.portfolio && (
                        <p className="text-sm text-primary mt-2">File selected: {formData.portfolio.name}</p>
                      )}
                    </div>
                  </div>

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
                        and understand the responsibilities of exam writing assistance.
                      </Label>
                    </div>

                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="background"
                        checked={formData.agreeToBackground}
                        onCheckedChange={(checked) =>
                          setFormData((prev) => ({ ...prev, agreeToBackground: checked as boolean }))
                        }
                      />
                      <Label htmlFor="background" className="text-sm leading-relaxed">
                        I consent to background verification and understand that my application will be reviewed before
                        approval.
                      </Label>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? "Submitting Application..." : "Submit Application"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
