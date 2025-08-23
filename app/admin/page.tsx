"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Users,
  FileText,
  DollarSign,
  TrendingUp,
  Settings,
  LogOut,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Eye,
  Edit,
  Trash2,
  Download,
  BarChart3,
  PieChart,
  Calendar,
} from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  phone: string
  type: "client" | "writer"
  status: "active" | "inactive" | "suspended"
  joinDate: string
  location: string
  rating?: number
  completedJobs?: number
}

interface Booking {
  id: string
  clientName: string
  writerName: string
  examType: string
  examDate: string
  location: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  amount: number
  createdDate: string
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    email: "rajesh@example.com",
    phone: "9876543210",
    type: "client",
    status: "active",
    joinDate: "2025-01-15",
    location: "Mumbai, Maharashtra",
  },
  {
    id: "2",
    name: "Priya Sharma",
    email: "priya@example.com",
    phone: "9876543211",
    type: "writer",
    status: "active",
    joinDate: "2025-01-10",
    location: "Delhi, NCR",
    rating: 4.8,
    completedJobs: 15,
  },
  {
    id: "3",
    name: "Amit Patel",
    email: "amit@example.com",
    phone: "9876543212",
    type: "client",
    status: "inactive",
    joinDate: "2025-01-20",
    location: "Ahmedabad, Gujarat",
  },
]

const mockBookings: Booking[] = [
  {
    id: "1",
    clientName: "Rajesh Kumar",
    writerName: "Priya Sharma",
    examType: "Engineering Entrance",
    examDate: "2025-03-25",
    location: "Mumbai, Maharashtra",
    status: "confirmed",
    amount: 1200,
    createdDate: "2025-01-15",
  },
  {
    id: "2",
    clientName: "Amit Patel",
    writerName: "Unassigned",
    examType: "Board Exams (12th)",
    examDate: "2025-03-30",
    location: "Ahmedabad, Gujarat",
    status: "pending",
    amount: 900,
    createdDate: "2025-01-20",
  },
]

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
      case "confirmed":
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "inactive":
      case "cancelled":
        return "bg-red-100 text-red-800"
      case "suspended":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
      case "confirmed":
      case "completed":
        return <CheckCircle className="w-3 h-3" />
      case "pending":
        return <Clock className="w-3 h-3" />
      case "inactive":
      case "cancelled":
        return <XCircle className="w-3 h-3" />
      case "suspended":
        return <AlertTriangle className="w-3 h-3" />
      default:
        return <Clock className="w-3 h-3" />
    }
  }

  const totalRevenue = mockBookings.reduce((sum, booking) => sum + booking.amount, 0)
  const totalUsers = mockUsers.length
  const totalBookings = mockBookings.length
  const activeWriters = mockUsers.filter((user) => user.type === "writer" && user.status === "active").length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-gradient-to-r from-card/50 via-muted/30 to-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary via-accent to-secondary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">ES</span>
              </div>
              <span className="font-serif font-bold text-xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Exam Script Admin
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-destructive/10">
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
              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground text-lg font-semibold">
                AD
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="font-serif font-bold text-3xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-muted-foreground">Manage your Exam Script platform</p>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-gradient-to-r from-muted/50 to-card/50">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="users"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Users
            </TabsTrigger>
            <TabsTrigger
              value="bookings"
              className="data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground"
            >
              Bookings
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-chart-2 data-[state=active]:text-white">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-chart-3 data-[state=active]:text-white">
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-border bg-gradient-to-br from-card to-card/80 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="w-4 h-4 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-primary">₹{totalRevenue.toLocaleString()}</div>
                  <p className="text-xs text-green-600">+12% from last month</p>
                </CardHeader>
              </Card>

              <Card className="border-border bg-gradient-to-br from-card to-card/80 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                    <Users className="w-4 h-4 text-accent" />
                  </div>
                  <div className="text-2xl font-bold text-accent">{totalUsers}</div>
                  <p className="text-xs text-green-600">+8% from last month</p>
                </CardHeader>
              </Card>

              <Card className="border-border bg-gradient-to-br from-card to-card/80 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                    <FileText className="w-4 h-4 text-secondary" />
                  </div>
                  <div className="text-2xl font-bold text-secondary">{totalBookings}</div>
                  <p className="text-xs text-green-600">+15% from last month</p>
                </CardHeader>
              </Card>

              <Card className="border-border bg-gradient-to-br from-card to-card/80 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Active Writers</CardTitle>
                    <TrendingUp className="w-4 h-4 text-chart-2" />
                  </div>
                  <div className="text-2xl font-bold text-chart-2">{activeWriters}</div>
                  <p className="text-xs text-green-600">+5% from last month</p>
                </CardHeader>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-border bg-gradient-to-br from-card to-card/80">
                <CardHeader>
                  <CardTitle className="font-serif flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Recent Bookings
                  </CardTitle>
                  <CardDescription>Latest exam assistance requests</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockBookings.slice(0, 3).map((booking) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{booking.examType}</p>
                            <p className="text-sm text-muted-foreground">{booking.clientName}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={getStatusColor(booking.status)}>
                            {getStatusIcon(booking.status)}
                            {booking.status}
                          </Badge>
                          <p className="text-sm font-medium mt-1">₹{booking.amount}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-gradient-to-br from-card to-card/80">
                <CardHeader>
                  <CardTitle className="font-serif flex items-center gap-2">
                    <Users className="w-5 h-5 text-accent" />
                    New Users
                  </CardTitle>
                  <CardDescription>Recently registered users</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockUsers.slice(0, 3).map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback className="bg-accent/10 text-accent">{user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.type}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(user.status)}>
                          {getStatusIcon(user.status)}
                          {user.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif font-semibold text-xl">User Management</h2>
              <Button className="bg-gradient-to-r from-primary to-accent">
                <Download className="w-4 h-4 mr-2" />
                Export Users
              </Button>
            </div>

            {/* Search and Filter */}
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Users</SelectItem>
                  <SelectItem value="client">Clients</SelectItem>
                  <SelectItem value="writer">Writers</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Users Table */}
            <Card className="border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-primary/10 text-primary text-sm">
                              {user.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.type === "writer" ? "default" : "secondary"}>{user.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(user.status)}>
                          {getStatusIcon(user.status)}
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{user.location}</TableCell>
                      <TableCell>{user.joinDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="ghost">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif font-semibold text-xl">Booking Management</h2>
              <Button className="bg-gradient-to-r from-secondary to-accent">
                <Download className="w-4 h-4 mr-2" />
                Export Bookings
              </Button>
            </div>

            {/* Bookings Table */}
            <Card className="border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Booking ID</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Writer</TableHead>
                    <TableHead>Exam Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell className="font-mono">#{booking.id}</TableCell>
                      <TableCell>{booking.clientName}</TableCell>
                      <TableCell>{booking.writerName}</TableCell>
                      <TableCell>{booking.examType}</TableCell>
                      <TableCell>{booking.examDate}</TableCell>
                      <TableCell className="font-semibold">₹{booking.amount}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(booking.status)}>
                          {getStatusIcon(booking.status)}
                          {booking.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="ghost">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <h2 className="font-serif font-semibold text-xl">Analytics & Reports</h2>

            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-border bg-gradient-to-br from-card to-card/80">
                <CardHeader>
                  <CardTitle className="font-serif flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    Revenue Analytics
                  </CardTitle>
                  <CardDescription>Monthly revenue trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Revenue chart will be displayed here</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-gradient-to-br from-card to-card/80">
                <CardHeader>
                  <CardTitle className="font-serif flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-accent" />
                    User Distribution
                  </CardTitle>
                  <CardDescription>Client vs Writer breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <PieChart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">User distribution chart will be displayed here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <h2 className="font-serif font-semibold text-xl">System Settings</h2>

            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-border bg-gradient-to-br from-card to-card/80">
                <CardHeader>
                  <CardTitle className="font-serif">Platform Configuration</CardTitle>
                  <CardDescription>Manage platform-wide settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="platform-name">Platform Name</Label>
                    <Input id="platform-name" value="Exam Script" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="support-email">Support Email</Label>
                    <Input id="support-email" value="jayarudrachalikwar@gmail.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="support-phone">Support Phone</Label>
                    <Input id="support-phone" value="9390533738" />
                  </div>
                  <Button className="w-full bg-gradient-to-r from-primary to-accent">Save Settings</Button>
                </CardContent>
              </Card>

              <Card className="border-border bg-gradient-to-br from-card to-card/80">
                <CardHeader>
                  <CardTitle className="font-serif">Pricing Configuration</CardTitle>
                  <CardDescription>Manage base pricing rates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="board-rate">Board Exams Rate</Label>
                    <Input id="board-rate" value="₹900" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="engineering-rate">Engineering Entrance Rate</Label>
                    <Input id="engineering-rate" value="₹1200" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="medical-rate">Medical Entrance Rate</Label>
                    <Input id="medical-rate" value="₹1500" />
                  </div>
                  <Button className="w-full bg-gradient-to-r from-secondary to-accent">Update Pricing</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
