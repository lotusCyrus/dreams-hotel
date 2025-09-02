"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, Star, QrCode, Clock, Utensils, Waves, Sparkles } from "lucide-react"

export default function HotelPage() {
  const [bookingData, setBookingData] = useState({
    checkIn: "",
    checkOut: "",
    guests: "2",
    rooms: "1",
  })

  const facilities = [
    {
      title: "Fine Dining Restaurant",
      description: "Michelin-starred cuisine with locally sourced ingredients",
      image: "/elegant-restaurant-interior-with-fine-dining-setup.png",
      icon: <Utensils className="h-6 w-6" />,
      qrCode: "restaurant-menu",
    },
    {
      title: "Rooftop Sky Bar",
      description: "Panoramic city views with craft cocktails and sunset dining",
      image: "/luxury-rooftop-bar-with-city-skyline-view-at-sunse.png",
      icon: <Waves className="h-6 w-6" />,
      qrCode: "rooftop-menu",
    },
    {
      title: "Luxury Spa & Wellness",
      description: "Rejuvenating treatments in a tranquil oasis",
      image: "/serene-spa-treatment-room-with-massage-table-and-c.png",
      icon: <Sparkles className="h-6 w-6" />,
      qrCode: "spa-services",
    },
  ]

  const menuItems = [
    {
      name: "Wagyu Beef Tenderloin",
      description: "Premium Japanese beef with truffle reduction",
      price: "$85",
      image: "/gourmet-wagyu-beef-dish-with-elegant-plating.png",
    },
    {
      name: "Pan-Seared Lobster",
      description: "Fresh Atlantic lobster with saffron butter",
      price: "$65",
      image: "/elegant-lobster-dish-with-saffron-sauce.png",
    },
    {
      name: "Signature Tasting Menu",
      description: "7-course culinary journey by our head chef",
      price: "$120",
      image: "/elegant-tasting-menu-presentation-multiple-courses.png",
    },
  ]

  const rooftopDrinks = [
    {
      name: "Sky Martini",
      description: "Premium gin with elderflower and city lights",
      price: "$18",
      image: "/elegant-martini-glass-with-city-lights-background.png",
    },
    {
      name: "Sunset Sangria",
      description: "Spanish wine blend with seasonal fruits",
      price: "$15",
      image: "/colorful-sangria-pitcher-with-fresh-fruits.png",
    },
    {
      name: "Champagne Selection",
      description: "Curated collection of premium champagnes",
      price: "$25-85",
      image: "/champagne-flutes-with-bubbles-elegant-presentation.png",
    },
  ]

  const spaServices = [
    {
      name: "Royal Relaxation Massage",
      description: "90-minute full body therapeutic massage",
      price: "$180",
      duration: "90 min",
    },
    {
      name: "Diamond Facial Treatment",
      description: "Luxury anti-aging facial with premium products",
      price: "$220",
      duration: "75 min",
    },
    {
      name: "Couples Spa Package",
      description: "Romantic spa experience for two",
      price: "$350",
      duration: "120 min",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/10">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/luxury-hotel-exterior-with-elegant-architecture-an.png')",
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="font-playfair text-6xl md:text-7xl font-bold mb-6 text-balance">Dreams Hotel</h1>
          <p className="text-xl md:text-2xl mb-8 text-balance font-light">
            Where luxury meets exceptional service in the heart of the city
          </p>
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 text-lg">
            Book Your Stay
          </Button>
        </div>
      </section>

      {/* Facilities Overview */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
              World-Class Facilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our exceptional amenities designed to create unforgettable experiences
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-border/50">
                <div className="relative overflow-hidden">
                  <img
                    src={facility.image || "/placeholder.svg"}
                    alt={facility.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-lg">{facility.icon}</div>
                </div>
                <CardHeader>
                  <CardTitle className="font-playfair text-xl">{facility.title}</CardTitle>
                  <CardDescription className="text-base">{facility.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                      <QrCode className="h-4 w-4" />
                      Scan Menu
                    </Button>
                    <Button className="bg-primary hover:bg-primary/90">Learn More</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurant Section */}
      <section className="py-20 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-card-foreground mb-4">
              Culinary Excellence
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Savor exceptional dishes crafted by our award-winning chefs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full font-semibold">
                    {item.price}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="font-playfair">{item.name}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-accent hover:bg-accent/90">Order Now</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="mr-4 bg-transparent">
              <QrCode className="h-4 w-4 mr-2" />
              Full Menu QR
            </Button>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Make Reservation
            </Button>
          </div>
        </div>
      </section>

      {/* Rooftop Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">Sky Bar Experience</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Elevate your evening with panoramic views and handcrafted cocktails
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {rooftopDrinks.map((drink, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={drink.image || "/placeholder.svg"}
                    alt={drink.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full font-semibold">
                    {drink.price}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="font-playfair">{drink.name}</CardTitle>
                  <CardDescription>{drink.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="mr-4 bg-transparent">
              <QrCode className="h-4 w-4 mr-2" />
              Drinks Menu QR
            </Button>
            <Button size="lg" className="bg-accent hover:bg-accent/90">
              Reserve Table
            </Button>
          </div>
        </div>
      </section>

      {/* Spa Section */}
      <section className="py-20 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-card-foreground mb-4">Wellness & Spa</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Rejuvenate your body and mind in our tranquil spa sanctuary
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {spaServices.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="font-playfair">{service.name}</CardTitle>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-1" />
                      {service.duration}
                    </div>
                  </div>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">{service.price}</span>
                    <Button className="bg-primary hover:bg-primary/90">Book Treatment</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">Book Your Stay</h2>
            <p className="text-lg opacity-90">Experience luxury and comfort at DreamsHotel</p>
          </div>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-4 gap-6">
                <div>
                  <Label htmlFor="checkin" className="text-primary-foreground">
                    Check-in
                  </Label>
                  <Input
                    id="checkin"
                    type="date"
                    value={bookingData.checkIn}
                    onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                    className="bg-white/20 border-white/30 text-primary-foreground placeholder:text-white/70"
                  />
                </div>
                <div>
                  <Label htmlFor="checkout" className="text-primary-foreground">
                    Check-out
                  </Label>
                  <Input
                    id="checkout"
                    type="date"
                    value={bookingData.checkOut}
                    onChange={(e) => setBookingData({ ...bookingData, checkOut: e.target.value })}
                    className="bg-white/20 border-white/30 text-primary-foreground placeholder:text-white/70"
                  />
                </div>
                <div>
                  <Label htmlFor="guests" className="text-primary-foreground">
                    Guests
                  </Label>
                  <Input
                    id="guests"
                    type="number"
                    min="1"
                    max="8"
                    value={bookingData.guests}
                    onChange={(e) => setBookingData({ ...bookingData, guests: e.target.value })}
                    className="bg-white/20 border-white/30 text-primary-foreground placeholder:text-white/70"
                  />
                </div>
                <div>
                  <Label htmlFor="rooms" className="text-primary-foreground">
                    Rooms
                  </Label>
                  <Input
                    id="rooms"
                    type="number"
                    min="1"
                    max="5"
                    value={bookingData.rooms}
                    onChange={(e) => setBookingData({ ...bookingData, rooms: e.target.value })}
                    className="bg-white/20 border-white/30 text-primary-foreground placeholder:text-white/70"
                  />
                </div>
              </div>
              <div className="mt-8 text-center">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-12 py-3">
                  Check Availability
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-playfair text-2xl font-bold mb-4">DreamsHotel</h3>
              <p className="text-background/80 mb-4">
                Luxury redefined in the heart of the city, where every moment becomes a cherished memory.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-sm text-background/80">5-Star Luxury</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Contact</h4>
              <div className="space-y-2 text-background/80">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>123 Luxury Avenue, Lagos City Center</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+234911234567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>reservations@grandluxe.com</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Services</h4>
              <ul className="space-y-2 text-background/80">
                <li>Fine Dining Restaurant</li>
                <li>Rooftop Sky Bar</li>
                <li>Luxury Spa & Wellness</li>
                <li>Concierge Services</li>
                <li>Valet Parking</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Access</h4>
              <div className="space-y-3">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <QrCode className="h-4 w-4 mr-2" />
                  Restaurant Menu
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <QrCode className="h-4 w-4 mr-2" />
                  Rooftop Menu
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <QrCode className="h-4 w-4 mr-2" />
                  Spa Services
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-background/20 mt-12 pt-8 text-center text-background/60">
            <p>&copy; 2024 DreamsHotel. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
