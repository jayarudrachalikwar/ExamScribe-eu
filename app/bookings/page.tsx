"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Calendar,
  MapPin,
  Clock,
  Star,
  ArrowLeft,
  FileText,
  MessageCircle,
  Phone,
  Mail,
  CheckCircle,
  AlertCircle,
  XCircle,
} from "lucide-react"
import Link from "next/link"

interface Booking {
  id: string
  examType: string
  examDate: string
  examTime: string
  location: string
  subjects: string[]
  duration: string
  status: "pending" | "confirmed" | "in-progress" | "completed" | "cancelled"
  writer?: {
    name: string
    rating: number
    phone: string
    email: string
  }
  cost: string
  bookingDate: string
  notes?: string
}

const mockBookings: Booking[] = [
  {
    id: "1",
    examType: "Engineering Entrance (JEE)",
    examDate: "March 25, 2025",
    examTime: "9:00 AM - 12:00 PM",
    location: "Mumbai, Maharashtra",
    subjects: ["Mathematics", "Physics"],
    duration: "3 hours",
    status: "confirmed",
    writer: {
      name: "Priya Sharma",
      rating: 4.8,
      phone: "+91 98765 43210",
      email: "priya.sharma@examassist.com",
    },
    cost: "₹2,500",
    bookingDate: "March 10, 2025",
    notes: "Writer will arrive 30 minutes before exam time",
  },
  {
    id: "2",
    examType: "Board Exams (12th)",
    examDate: "March 30, 2025",
    examTime: "10:00 AM - 12:30 PM",
    location: "Delhi, NCR",
    subjects: ["Accountancy", "Business Studies"],
    duration: "2.5 hours",
    status: "pending",
    cost: "₹2,000",
    bookingDate: "March 12, 2025",
  },
  {
    id: "3",
    examType: "Medical Entrance (NEET)",
    examDate: "February 15, 2025",
    examTime: "2:00 PM - 6:00 PM",
    location: "Bangalore, Karnataka",
    subjects: ["Biology", "Chemistry", "Physics"],
    duration: "4 hours",
    status: "completed",
    writer: {
      name: "Rajesh Kumar",
      rating: 4.9,
      phone: "+91 87654 32109",
      email: "rajesh.kumar@examassist.com",
    },
    cost: "₹3,500",
    bookingDate: "February 1, 2025",
    notes: "Excellent service provided",
  },
]

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [sortBy, setSortBy] = useState("date")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "in-progress":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-3 h-3" />
      case "pending":
        return <Clock className="w-3 h-3" />
      case "in-progress":
        return <AlertCircle className="w-3 h-3" />
      case "completed":
        return <CheckCircle className="w-3 h-3" />
      case "cancelled":
        return <XCircle className="w-3 h-3" />
      default:
        return <Clock className="w-3 h-3" />
    }
  }

  const filteredBookings = mockBookings.filter((booking) => {
    if (activeTab === "all") return true
    return booking.status === activeTab
  })

  const sortedBookings = [...filteredBookings].sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.examDate).getTime() - new Date(a.examDate).getTime()
    } else if (sortBy === "status") {
      return a.status.localeCompare(b.status)
    }
    return 0
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Link>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">EA</span>
                </div>
                <span className="font-serif font-bold text-xl text-foreground">My Bookings</span>
              </div>
            </div>
            <Button asChild>
              <Link href="/book-service">New Booking</Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif font-bold text-3xl text-foreground mb-2">My Bookings</h1>
          <p className="text-muted-foreground">Manage and track your exam assistance bookings</p>
        </div>

        {/* Filters and Sorting */}
        <div className="flex items-center justify-between mb-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All Bookings</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>
          </Tabs>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48 bg-input">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Sort by Date</SelectItem>
              <SelectItem value="status">Sort by Status</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Bookings List */}
        <div className="space-y-6">
          {sortedBookings.length === 0 ? (
            <Card className="border-border">
              <CardContent className="text-center py-12">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-serif font-semibold text-lg mb-2">No bookings found</h3>
                <p className="text-muted-foreground mb-4">
                  {activeTab === "all" ? "You haven't made any bookings yet." : `No ${activeTab} bookings found.`}
                </p>
                <Button asChild>
                  <Link href="/book-service">Book Your First Service</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            sortedBookings.map((booking) => (
              <Card key={booking.id} className="border-border">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="font-serif text-xl">{booking.examType}</CardTitle>
                        <Badge className={getStatusColor(booking.status)}>
                          {getStatusIcon(booking.status)}
                          {booking.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {booking.examDate}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {booking.examTime}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {booking.location}
                        </div>
                      </div>
                      <CardDescription>
                        Subjects: {booking.subjects.join(", ")} • Duration: {booking.duration}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary mb-1">{booking.cost}</div>
                      <div className="text-sm text-muted-foreground">Total cost</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {booking.writer && (
                    <div className="bg-muted/50 rounded-lg p-4 mb-4">
                      <h4 className="font-semibold text-sm mb-3">Assigned Writer</h4>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                              {booking.writer.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{booking.writer.name}</p>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs text-muted-foreground">{booking.writer.rating}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Phone className="w-4 h-4 mr-1" />
                            Call
                          </Button>
                          <Button size="sm" variant="outline">
                            <Mail className="w-4 h-4 mr-1" />
                            Email
                          </Button>
                          <Button size="sm" variant="outline">
                            <MessageCircle className="w-4 h-4 mr-1" />
                            Chat
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {booking.notes && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                      <p className="text-sm text-blue-800">{booking.notes}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="text-sm text-muted-foreground">Booked on {booking.bookingDate}</div>
                    <div className="flex gap-2">
                      {booking.status === "pending" && (
                        <Button size="sm" variant="outline">
                          Cancel Booking
                        </Button>
                      )}
                      {booking.status === "confirmed" && (
                        <Button size="sm" variant="outline">
                          Modify Booking
                        </Button>
                      )}
                      {booking.status === "completed" && (
                        <Button size="sm" variant="outline">
                          Rate & Review
                        </Button>
                      )}
                      <Button size="sm">View Details</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
