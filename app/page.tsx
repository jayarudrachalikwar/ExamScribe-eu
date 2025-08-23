import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Users, MapPin, Shield, Heart, Calculator } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">ES</span>
              </div>
              <span className="font-serif font-bold text-xl text-primary">Exam Script</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link href="#services" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Services
              </Link>
              <Link href="/pricing" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Pricing
              </Link>
              <Link href="#about" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                About
              </Link>
              <Link href="#contact" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Contact
              </Link>
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                asChild
              >
                <Link href="/login">Login</Link>
              </Button>
              <Button className="bg-primary hover:bg-primary/90" asChild>
                <Link href="/register">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4 bg-secondary text-secondary-foreground">
            Serving All of India
          </Badge>
          <h1 className="font-serif font-black text-4xl md:text-6xl text-foreground mb-6 leading-tight">
            Professional Exam Writing
            <span className="text-primary block">Assistance Services</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Empowering handicapped persons and accident victims to achieve their academic goals through our dedicated
            exam writing assistance services across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 bg-primary hover:bg-primary/90" asChild>
              <Link href="/register?type=client">Book Our Services</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
              asChild
            >
              <Link href="/pricing">Calculate Pricing</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
              asChild
            >
              <Link href="/register?type=writer">Join Our Team</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-primary mb-4">How We Help You Succeed</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive exam assistance services are designed to support your academic journey with
              professionalism and care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-serif text-primary">Professional Writers</CardTitle>
                <CardDescription>
                  Qualified professionals with minimum 12th pass education, fluent in 2-3 languages
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-sm">Excellent communication skills</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-sm">Multi-language proficiency</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-sm">Verified qualifications</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle className="font-serif text-secondary">Pan-India Coverage</CardTitle>
                <CardDescription>
                  We provide services across all states in India with travel arrangements included
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-secondary" />
                    <span className="text-sm">All major cities covered</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-secondary" />
                    <span className="text-sm">Travel & accommodation handled</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-secondary" />
                    <span className="text-sm">Local language support</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="font-serif text-accent">Verified Process</CardTitle>
                <CardDescription>
                  Strict verification with medical certificates to ensure genuine assistance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    <span className="text-sm">Medical certificate verification</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    <span className="text-sm">Anti-fraud measures</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    <span className="text-sm">Confidential & secure</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1" asChild>
              <Link href="/pricing">
                <CardHeader>
                  <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center mb-4">
                    <Calculator className="w-6 h-6 text-chart-2" />
                  </div>
                  <CardTitle className="font-serif text-chart-2">Affordable Pricing</CardTitle>
                  <CardDescription>
                    Clear, upfront pricing with no hidden fees. Calculate your cost instantly
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-chart-2" />
                      <span className="text-sm">Instant cost calculator</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-chart-2" />
                      <span className="text-sm">50% reduced pricing</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-chart-2" />
                      <span className="text-sm">No hidden charges</span>
                    </li>
                  </ul>
                </CardContent>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif font-bold text-3xl md:text-4xl text-primary mb-6">Our Mission & Vision</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Exam Script was founded with a simple yet powerful mission: to ensure that physical limitations never
                become barriers to academic achievement. We believe every individual deserves equal opportunities to
                pursue their educational goals at affordable prices.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Heart className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-serif font-semibold text-foreground mb-1">Compassionate Service</h3>
                    <p className="text-muted-foreground">
                      We understand the challenges faced by our clients and provide empathetic, professional support.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-serif font-semibold text-foreground mb-1">Trusted Platform</h3>
                    <p className="text-muted-foreground">
                      Our rigorous verification process ensures genuine assistance for those who truly need it.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-serif font-semibold text-foreground mb-1">Quality Team</h3>
                    <p className="text-muted-foreground">
                      Our writers are carefully selected and trained to provide the highest quality assistance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-2xl p-8 border border-border shadow-lg">
              <h3 className="font-serif font-bold text-2xl text-card-foreground mb-6">Company Information</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-card-foreground mb-2">Founder</h4>
                  <p className="text-muted-foreground">Chalikwar Jaya Rudra</p>
                </div>
                <div>
                  <h4 className="font-semibold text-card-foreground mb-2">Contact Information</h4>
                  <p className="text-muted-foreground">Phone: 9390533738</p>
                  <p className="text-muted-foreground">Email: jayarudrachalikwar@gmail.com</p>
                </div>
                <div>
                  <h4 className="font-semibold text-card-foreground mb-2">Service Areas</h4>
                  <p className="text-muted-foreground">All states across India</p>
                </div>
                <div>
                  <h4 className="font-semibold text-card-foreground mb-2">Established</h4>
                  <p className="text-muted-foreground">2025 - Serving the community with dedication</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of students who have achieved their academic goals with our professional and affordable
            assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 bg-white text-primary hover:bg-gray-100"
              asChild
            >
              <Link href="/register?type=client">Book Our Services</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-white text-white hover:bg-white hover:text-primary bg-transparent"
              asChild
            >
              <Link href="/pricing">Calculate Pricing</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-white text-white hover:bg-white hover:text-primary bg-transparent"
              asChild
            >
              <Link href="/register?type=writer">Become a Writer</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">ES</span>
                </div>
                <span className="font-serif font-bold text-xl text-primary">Exam Script</span>
              </div>
              <p className="text-muted-foreground mb-4 max-w-md">
                Empowering academic success through professional and affordable exam writing assistance for handicapped
                persons and accident victims across India.
              </p>
            </div>
            <div>
              <h3 className="font-serif font-semibold text-card-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/register?type=client"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Book Services
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-muted-foreground hover:text-primary transition-colors">
                    Pricing Calculator
                  </Link>
                </li>
                <li>
                  <Link
                    href="/register?type=writer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Join Our Team
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">
                    Login
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif font-semibold text-card-foreground mb-4">Contact</h3>
              <ul className="space-y-2">
                <li className="text-muted-foreground">Phone: 9390533738</li>
                <li className="text-muted-foreground">Email: jayarudrachalikwar@gmail.com</li>
                <li className="text-muted-foreground">Service: Pan-India</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-muted-foreground">
              © 2025 Exam Script. All rights reserved. Founded by Chalikwar Jaya Rudra.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
