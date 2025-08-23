"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Clock, GraduationCap, Languages, Search, Filter, ArrowLeft, Calendar, Users, Star } from "lucide-react"
import Link from "next/link"

interface JobListing {
  id: string
  title: string
  location: string
  examDate: string
  duration: string
  subjects: string[]
  languages: string[]
  requirements: string[]
  compensation: string
  urgency: "low" | "medium" | "high"
  clientRating: number
  description: string
}

const mockJobs: JobListing[] = [
  {
    id: "1",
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
  },
  {
    id: "2",
    title: "Commerce Exam Writing Support",
    location: "Delhi, NCR",
    examDate: "March 30, 2025",
    duration: "2.5 hours",
    subjects: ["Accountancy", "Business Studies"],
    languages: ["English", "Hindi"],
    requirements: ["12th Pass", "Commerce Background"],
    compensation: "₹2,000",
    urgency: "medium",
    clientRating: 4.6,
    description: "Support needed for 12th board exams. Client has visual impairment.",
  },
  {
    id: "3",
    title: "Medical Entrance Exam Assistant",
    location: "Bangalore, Karnataka",
    examDate: "April 5, 2025",
    duration: "4 hours",
    subjects: ["Biology", "Chemistry", "Physics"],
    languages: ["English", "Kannada"],
    requirements: ["12th Pass", "Science Background", "Medical Knowledge Preferred"],
    compensation: "₹3,500",
    urgency: "high",
    clientRating: 4.9,
    description: "NEET exam assistance required. Client has hand injury from recent accident.",
  },
  {
    id: "4",
    title: "Literature Exam Support",
    location: "Chennai, Tamil Nadu",
    examDate: "April 10, 2025",
    duration: "3 hours",
    subjects: ["English Literature", "Tamil Literature"],
    languages: ["English", "Tamil"],
    requirements: ["12th Pass", "Literature Background"],
    compensation: "₹2,200",
    urgency: "low",
    clientRating: 4.7,
    description: "University literature exam assistance. Client has cerebral palsy affecting writing ability.",
  },
]

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("")
  const [urgencyFilter, setUrgencyFilter] = useState("")
  const [subjectFilter, setSubjectFilter] = useState("")

  const filteredJobs = mockJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.subjects.some((subject) => subject.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase())
    const matchesUrgency = !urgencyFilter || job.urgency === urgencyFilter
    const matchesSubject =
      !subjectFilter || job.subjects.some((subject) => subject.toLowerCase().includes(subjectFilter.toLowerCase()))

    return matchesSearch && matchesLocation && matchesUrgency && matchesSubject
  })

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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">EA</span>
                </div>
                <span className="font-serif font-bold text-xl text-foreground">Job Board</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/register?type=writer">Join as Writer</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-4">
            Available Writing Opportunities
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Help students achieve their academic goals by providing professional exam writing assistance. All positions
            require verification and background checks.
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8 border-border">
          <CardHeader>
            <CardTitle className="font-serif flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filter Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search jobs or subjects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-input"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Select onValueChange={setLocationFilter}>
                  <SelectTrigger className="bg-input">
                    <SelectValue placeholder="All locations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All locations</SelectItem>
                    <SelectItem value="mumbai">Mumbai</SelectItem>
                    <SelectItem value="delhi">Delhi</SelectItem>
                    <SelectItem value="bangalore">Bangalore</SelectItem>
                    <SelectItem value="chennai">Chennai</SelectItem>
                    <SelectItem value="kolkata">Kolkata</SelectItem>
                    <SelectItem value="hyderabad">Hyderabad</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Urgency</label>
                <Select onValueChange={setUrgencyFilter}>
                  <SelectTrigger className="bg-input">
                    <SelectValue placeholder="All urgency levels" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All urgency levels</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="medium">Medium Priority</SelectItem>
                    <SelectItem value="low">Low Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Subject</label>
                <Select onValueChange={setSubjectFilter}>
                  <SelectTrigger className="bg-input">
                    <SelectValue placeholder="All subjects" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All subjects</SelectItem>
                    <SelectItem value="mathematics">Mathematics</SelectItem>
                    <SelectItem value="physics">Physics</SelectItem>
                    <SelectItem value="chemistry">Chemistry</SelectItem>
                    <SelectItem value="biology">Biology</SelectItem>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="commerce">Commerce</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Job Listings */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif font-semibold text-xl">{filteredJobs.length} Opportunities Available</h2>
            <Select defaultValue="newest">
              <SelectTrigger className="w-48 bg-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="urgent">Most Urgent</SelectItem>
                <SelectItem value="compensation">Highest Pay</SelectItem>
                <SelectItem value="rating">Best Rated Clients</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filteredJobs.length === 0 ? (
            <Card className="border-border">
              <CardContent className="text-center py-12">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-serif font-semibold text-lg mb-2">No opportunities found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or check back later for new opportunities.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("")
                    setLocationFilter("")
                    setUrgencyFilter("")
                    setSubjectFilter("")
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {filteredJobs.map((job) => (
                <Card key={job.id} className="border-border hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="font-serif text-xl">{job.title}</CardTitle>
                          <Badge className={getUrgencyColor(job.urgency)}>{job.urgency} priority</Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {job.examDate}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {job.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            {job.clientRating}
                          </div>
                        </div>
                        <CardDescription className="text-base">{job.description}</CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary mb-1">{job.compensation}</div>
                        <div className="text-sm text-muted-foreground">Total compensation</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                          <GraduationCap className="w-4 h-4" />
                          Subjects
                        </h4>
                        <div className="flex flex-wrap gap-1">
                          {job.subjects.map((subject) => (
                            <Badge key={subject} variant="secondary" className="text-xs">
                              {subject}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                          <Languages className="w-4 h-4" />
                          Languages
                        </h4>
                        <div className="flex flex-wrap gap-1">
                          {job.languages.map((language) => (
                            <Badge key={language} variant="outline" className="text-xs">
                              {language}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-sm mb-2">Requirements</h4>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {job.requirements.map((req, index) => (
                            <li key={index}>• {req}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="text-sm text-muted-foreground">
                        Posted 2 hours ago • {Math.floor(Math.random() * 5) + 1} applicants
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Save Job
                        </Button>
                        <Button size="sm" asChild>
                          <Link href={`/jobs/${job.id}/apply`}>Apply Now</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Call to Action */}
        <Card className="mt-12 bg-primary text-primary-foreground border-primary">
          <CardContent className="text-center py-8">
            <h3 className="font-serif font-bold text-2xl mb-4">Ready to Make a Difference?</h3>
            <p className="text-lg mb-6 opacity-90">
              Join our community of dedicated writers helping students achieve their academic dreams.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/register?type=writer">Register as Writer</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
