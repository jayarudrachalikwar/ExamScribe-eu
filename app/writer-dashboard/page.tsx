"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Calendar,
  MapPin,
  Clock,
  Star,
  FileText,
  Settings,
  LogOut,
  CheckCircle,
  AlertCircle,
  DollarSign,
} from "lucide-react"
import Link from "next/link"

interface Application {
  id: string
  jobTitle: string
  location: string
  examDate: string
  compensation: string
  status: "pending" | "accepted" | "rejected" | "completed"
  appliedDate: string
  clientRating: number
}

interface CompletedJob {
  id: string
  jobTitle: string
  location: string
  examDate: string
  compensation: string
  clientRating: number
  clientFeedback: string
  completedDate: string
}

const mockApplications: Application[] = [
  {
    id: "1",
    jobTitle: "Mathematics Exam Assistant - Engineering Entrance",
    location: "Mumbai, Maharashtra",
    examDate: "March 25, 2025",
    compensation: "₹2,500",
    status: "accepted",
    appliedDate: "March 10, 2025",
    clientRating: 4.8,
  },
  {
    id: "2",
    jobTitle: "Commerce Exam Writing Support",
    location: "Delhi, NCR",
    examDate: "March 30, 2025",
    compensation: "₹2,000",
    status: "pending",
    appliedDate: "March 12, 2025",
    clientRating: 4.6,
  },
]

const mockCompletedJobs: CompletedJob[] = [
  {
    id: "1",
    jobTitle: "Physics Exam Assistant",
    location: "Bangalore, Karnataka",
    examDate: "February 15, 2025",
    compensation: "₹2,200",
    clientRating: 5.0,
    clientFeedback: "Excellent support! Very professional and helped me achieve great results.",
    completedDate: "February 15, 2025",
  },
  {
    id: "2",
    jobTitle: "Chemistry Lab Exam Support",
    location: "Chennai, Tamil Nadu",
    examDate: "February 20, 2025",
    compensation: "₹1,800",
    clientRating: 4.8,
    clientFeedback: "Great assistance with detailed explanations. Highly recommended!",
    completedDate: "February 20, 2025",
  },
]

export default function WriterDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "accepted":
        return <CheckCircle className="w-3 h-3" />
      case "pending":
        return <Clock className="w-3 h-3" />
      case "rejected":
        return <AlertCircle className="w-3 h-3" />
      case "completed":
        return <CheckCircle className="w-3 h-3" />
      default:
        return <Clock className="w-3 h-3" />
    }
  }

  const totalEarnings = mockCompletedJobs.reduce(
    (sum, job) => sum + Number.parseInt(job.compensation.replace("₹", "").replace(",", "")),
    0,
  )

  const averageRating = mockCompletedJobs.reduce((sum, job) => sum + job.clientRating, 0) / mockCompletedJobs.length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">EA</span>
              </div>
              <span className="font-serif font-bold text-xl text-foreground">Writer Dashboard</span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button variant="ghost" size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">JD</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="font-serif font-bold text-3xl text-foreground">Welcome back, John!</h1>
              <p className="text-muted-foreground">Professional Exam Writing Assistant</p>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="applications">My Applications</TabsTrigger>
            <TabsTrigger value="completed">Completed Jobs</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">₹{totalEarnings.toLocaleString()}</div>
                </CardHeader>
              </Card>

              <Card className="border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Completed Jobs</CardTitle>
                    <CheckCircle className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{mockCompletedJobs.length}</div>
                </CardHeader>
              </Card>

              <Card className="border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
                    <Star className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{averageRating.toFixed(1)}</div>
                </CardHeader>
              </Card>

              <Card className="border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Active Applications</CardTitle>
                    <FileText className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{mockApplications.length}</div>
                </CardHeader>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="font-serif">Upcoming Exams</CardTitle>
                  <CardDescription>Your scheduled exam assistance sessions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockApplications
                      .filter((app) => app.status === "accepted")
                      .map((app) => (
                        <div
                          key={app.id}
                          className="flex items-center justify-between p-4 bg-card rounded-lg border border-border"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Calendar className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">{app.jobTitle}</p>
                              <p className="text-sm text-muted-foreground">{app.examDate}</p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(app.status)}>
                            {getStatusIcon(app.status)}
                            {app.status}
                          </Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="font-serif">Recent Feedback</CardTitle>
                  <CardDescription>What clients are saying about your work</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockCompletedJobs.slice(0, 2).map((job) => (
                      <div key={job.id} className="p-4 bg-card rounded-lg border border-border">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-sm">{job.jobTitle}</p>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{job.clientRating}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{job.clientFeedback}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif font-semibold text-xl">My Applications</h2>
              <Button asChild>
                <Link href="/jobs">Browse More Jobs</Link>
              </Button>
            </div>

            <div className="space-y-4">
              {mockApplications.map((app) => (
                <Card key={app.id} className="border-border">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="font-serif text-lg">{app.jobTitle}</CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {app.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {app.examDate}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            {app.clientRating}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-primary mb-1">{app.compensation}</div>
                        <Badge className={getStatusColor(app.status)}>
                          {getStatusIcon(app.status)}
                          {app.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Applied on {app.appliedDate}</span>
                      {app.status === "accepted" && (
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            <h2 className="font-serif font-semibold text-xl">Completed Jobs</h2>

            <div className="space-y-4">
              {mockCompletedJobs.map((job) => (
                <Card key={job.id} className="border-border">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="font-serif text-lg">{job.jobTitle}</CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {job.completedDate}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-primary mb-1">{job.compensation}</div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{job.clientRating}</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <h4 className="font-semibold text-sm mb-2">Client Feedback</h4>
                      <p className="text-sm text-muted-foreground">{job.clientFeedback}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="font-serif">Profile Settings</CardTitle>
                <CardDescription>Manage your writer profile and preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Settings className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-serif font-semibold text-lg mb-2">Profile Management</h3>
                  <p className="text-muted-foreground mb-4">
                    Update your qualifications, availability, and preferences.
                  </p>
                  <Button variant="outline">Edit Profile</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
