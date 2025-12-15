"use client"
import { useState } from "react"
import {
  MapPin,
  Star,
  Clock,
  DollarSign,
  Search,
  ShoppingCart,
  X,
  Plus,
  Minus,
  ArrowLeft,
  BarChart3,
  CheckCircle,
  LogOut,
  Flame,
  Users,
  AlertCircle,
  Eye,
  EyeOff,
  FileText,
} from "lucide-react"

type Screen =
  | "landing"
  | "login"
  | "signup"
  | "customer-home"
  | "restaurant"
  | "cart"
  | "checkout"
  | "tracking"
  | "profile"
  | "recipes"
  | "nutrition"
  | "favorites"
  | "meal-planner"
  | "vendor-signup"
  | "vendor-storefront"
  | "vendor-menu"
  | "vendor-orders"
  | "vendor-reports"
  | "vendor-dashboard"
  | "admin-dashboard"
  | "admin-vendors"
  | "admin-analytics"

export default function FoodDeliveryApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing")
  const [userRole, setUserRole] = useState<"customer" | "vendor" | "admin" | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [selectedRestaurant, setSelectedRestaurant] = useState(1)
  const [cart, setCart] = useState<{ id: number; name: string; price: number; quantity: number }[]>([])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [loginRole, setLoginRole] = useState<"customer" | "vendor" | "admin">("customer")
  const [signupRole, setSignupRole] = useState<"customer" | "vendor">("customer")

  // Vendor state
  const [vendorData, setVendorData] = useState({
    storeName: "The Golden Fork",
    businessType: "Indian Restaurant",
    businessLicense: "LIC123456",
    approvalStatus: "approved",
  })
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: "Biryani", price: 299, category: "Rice", ingredients: "Rice, Spices, Meat", image: "🍚" },
    {
      id: 2,
      name: "Butter Chicken",
      price: 349,
      category: "Curry",
      ingredients: "Chicken, Butter, Cream",
      image: "🍗",
    },
    {
      id: 3,
      name: "Paneer Tikka",
      price: 249,
      category: "Appetizer",
      ingredients: "Paneer, Yogurt, Spices",
      image: "🧀",
    },
  ])
  const [orders, setOrders] = useState([
    { id: 1001, customer: "John Doe", items: "Biryani x2", total: 598, status: "preparing", time: "15 mins" },
    { id: 1002, customer: "Jane Smith", items: "Butter Chicken x1", total: 349, status: "ready", time: "5 mins" },
  ])

  // Restaurants data
  const restaurants = [
    { id: 1, name: "The Golden Fork", rating: 4.8, time: "30 mins", price: "₹₹", cuisines: "Indian, North Indian" },
    { id: 2, name: "Pizza Paradise", rating: 4.5, time: "25 mins", price: "₹₹", cuisines: "Italian, Pizza" },
    { id: 3, name: "Spice Route", rating: 4.7, time: "35 mins", price: "₹₹", cuisines: "Indian, Chinese" },
    { id: 4, name: "Burger Bliss", rating: 4.3, time: "20 mins", price: "₹", cuisines: "Fast Food, Burgers" },
  ]

  const handleLogin = (email: string, password: string, role: "customer" | "vendor" | "admin") => {
    setIsLoggedIn(true)
    setUserRole(role)
    if (role === "customer") {
      setCurrentScreen("customer-home")
    } else if (role === "vendor") {
      setCurrentScreen("vendor-dashboard")
    } else {
      setCurrentScreen("admin-dashboard")
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserRole(null)
    setCurrentScreen("landing")
    setSidebarOpen(false)
  }

  const handleAddToCart = (item: { id: number; name: string; price: number }) => {
    const existing = cart.find((c) => c.id === item.id)
    if (existing) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c)))
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  const handleRemoveFromCart = (id: number) => {
    setCart(cart.filter((c) => c.id !== id))
  }

  const handleUpdateCartQty = (id: number, qty: number) => {
    if (qty <= 0) {
      handleRemoveFromCart(id)
    } else {
      setCart(cart.map((c) => (c.id === id ? { ...c, quantity: qty } : c)))
    }
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleAddMenuItem = (item: any) => {
    setMenuItems([...menuItems, { ...item, id: Date.now() }])
  }

  const handleDeleteMenuItem = (id: number) => {
    setMenuItems(menuItems.filter((item) => item.id !== id))
  }

  const handleUpdateOrderStatus = (id: number, status: string) => {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)))
  }

  if (!isLoggedIn && currentScreen === "landing") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary via-background to-secondary flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-8">
          <div className="space-y-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg">
              <span className="text-4xl font-bold text-primary">F</span>
            </div>
            <h1 className="text-5xl font-bold text-white">FoodHub</h1>
            <p className="text-lg text-white/90">Food Delivery at its Best</p>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => setCurrentScreen("login")}
              className="w-full py-3 bg-white text-primary font-bold rounded-lg hover:bg-white/90 transition-colors shadow-lg"
            >
              Get Started
            </button>
            <button
              onClick={() => setCurrentScreen("signup")}
              className="w-full py-3 bg-white/20 text-white font-bold rounded-lg hover:bg-white/30 transition-colors border-2 border-white"
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!isLoggedIn && currentScreen === "login") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full space-y-6">
          <button
            onClick={() => setCurrentScreen("landing")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <div className="space-y-2 text-center mb-6">
            <h2 className="text-3xl font-bold text-foreground">Welcome Back</h2>
            <p className="text-muted-foreground">Login to your account</p>
          </div>

          <div className="flex gap-2 mb-6">
            {(["customer", "vendor", "admin"] as const).map((role) => (
              <button
                key={role}
                onClick={() => setLoginRole(role)}
                className={`flex-1 py-2 rounded-lg font-medium transition-colors capitalize ${
                  loginRole === role ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleLogin("user@example.com", "password123", loginRole)
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors"
            >
              Login
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <button onClick={() => setCurrentScreen("signup")} className="text-primary hover:underline font-medium">
              Sign up
            </button>
          </p>
        </div>
      </div>
    )
  }

  if (!isLoggedIn && currentScreen === "signup") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full space-y-6">
          <button
            onClick={() => setCurrentScreen("landing")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <div className="space-y-2 text-center mb-6">
            <h2 className="text-3xl font-bold text-foreground">Create Account</h2>
            <p className="text-muted-foreground">Join FoodHub today</p>
          </div>

          <div className="flex gap-2 mb-6">
            {(["customer", "vendor"] as const).map((role) => (
              <button
                key={role}
                onClick={() => setSignupRole(role)}
                className={`flex-1 py-2 rounded-lg font-medium transition-colors capitalize ${
                  signupRole === role ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleLogin("newuser@example.com", "password123", signupRole)
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
              />
            </div>

            {signupRole === "vendor" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Business Name</label>
                  <input
                    type="text"
                    placeholder="Your Restaurant Name"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Business License</label>
                  <input
                    type="text"
                    placeholder="License Number"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors"
            >
              Create Account
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <button onClick={() => setCurrentScreen("login")} className="text-primary hover:underline font-medium">
              Login
            </button>
          </p>
        </div>
      </div>
    )
  }

  // Main app header
  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-white sticky top-0 z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => {
                if (userRole === "customer") setCurrentScreen("customer-home")
                else if (userRole === "vendor") setCurrentScreen("vendor-dashboard")
                else setCurrentScreen("admin-dashboard")
              }}
            >
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <h1 className="text-2xl font-bold text-primary hidden sm:block">FoodHub</h1>
            </div>

            {userRole === "customer" && currentScreen === "customer-home" && (
              <div className="flex-1 max-w-md mx-4 hidden sm:block">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search restaurants..."
                    className="w-full pl-10 pr-4 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 sm:gap-4">
              {userRole === "customer" && cart.length > 0 && (
                <button
                  onClick={() => setCurrentScreen("cart")}
                  className="relative p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <ShoppingCart className="w-6 h-6 text-foreground" />
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cart.length}
                  </span>
                </button>
              )}
              <button onClick={handleLogout} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <LogOut className="w-6 h-6 text-foreground" />
              </button>
            </div>
          </div>
        </header>

        {/* Customer Screens */}
        {userRole === "customer" && (
          <div>
            {currentScreen === "customer-home" && (
              <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
                {/* Hero Banner */}
                <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl p-8 flex items-center justify-between">
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold">Order Your Favorite Food</h2>
                    <p className="text-white/90">Fast delivery from 1000+ restaurants</p>
                  </div>
                  <Flame className="w-16 h-16 opacity-20" />
                </div>

                {/* Quick Links */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <button
                    onClick={() => setCurrentScreen("recipes")}
                    className="p-4 border border-border rounded-lg hover:border-primary transition-colors text-center space-y-2"
                  >
                    <FileText className="w-8 h-8 text-primary mx-auto" />
                    <span className="font-medium text-sm">Recipes</span>
                  </button>
                  <button
                    onClick={() => setCurrentScreen("nutrition")}
                    className="p-4 border border-border rounded-lg hover:border-primary transition-colors text-center space-y-2"
                  >
                    <BarChart3 className="w-8 h-8 text-primary mx-auto" />
                    <span className="font-medium text-sm">Nutrition</span>
                  </button>
                  <button
                    onClick={() => setCurrentScreen("favorites")}
                    className="p-4 border border-border rounded-lg hover:border-primary transition-colors text-center space-y-2"
                  >
                    <Star className="w-8 h-8 text-primary mx-auto" />
                    <span className="font-medium text-sm">Favorites</span>
                  </button>
                  <button
                    onClick={() => setCurrentScreen("meal-planner")}
                    className="p-4 border border-border rounded-lg hover:border-primary transition-colors text-center space-y-2"
                  >
                    <Calendar className="w-8 h-8 text-primary mx-auto" />
                    <span className="font-medium text-sm">Meal Planner</span>
                  </button>
                </div>

                {/* Restaurants */}
                <div>
                  <h3 className="text-2xl font-bold mb-4">Popular Restaurants</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {restaurants.map((res) => (
                      <button
                        key={res.id}
                        onClick={() => {
                          setSelectedRestaurant(res.id)
                          setCurrentScreen("restaurant")
                        }}
                        className="p-4 border border-border rounded-lg hover:shadow-lg hover:border-primary transition-all text-left space-y-3"
                      >
                        <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center text-4xl">
                          🍽️
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-bold">{res.name}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            <span>{res.rating}</span>
                            <Clock className="w-4 h-4" />
                            <span>{res.time}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{res.cuisines}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentScreen === "restaurant" && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("customer-home")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-6">
                    <div className="space-y-2">
                      <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center text-7xl">
                        🍽️
                      </div>
                      <h2 className="text-3xl font-bold">The Golden Fork</h2>
                      <div className="flex items-center gap-4 text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span>4.8 (1.2k reviews)</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>30 mins</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold mb-4">Menu</h3>
                      <div className="space-y-3">
                        {menuItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary transition-colors"
                          >
                            <div className="flex-1">
                              <div className="font-bold">{item.name}</div>
                              <div className="text-sm text-muted-foreground">{item.ingredients}</div>
                              <div className="text-primary font-bold mt-1">₹{item.price}</div>
                            </div>
                            <button
                              onClick={() => handleAddToCart({ id: item.id, name: item.name, price: item.price })}
                              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                            >
                              Add
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border border-border rounded-lg p-4 h-fit sticky top-24 space-y-4">
                    <h3 className="font-bold text-lg">Order Summary</h3>
                    <div className="space-y-2 text-sm">
                      <p className="text-muted-foreground">Free delivery on orders over ₹500</p>
                      <p className="text-muted-foreground">Estimated delivery: 30 mins</p>
                    </div>
                    <button
                      onClick={() => cart.length > 0 && setCurrentScreen("cart")}
                      disabled={cart.length === 0}
                      className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-bold"
                    >
                      View Cart ({cart.length})
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentScreen === "cart" && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    {cart.length === 0 ? (
                      <div className="text-center py-12 text-muted-foreground">
                        <ShoppingCart className="w-16 h-16 mx-auto opacity-20 mb-4" />
                        <p>Your cart is empty</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {cart.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between p-4 border border-border rounded-lg"
                          >
                            <div className="flex-1">
                              <div className="font-bold">{item.name}</div>
                              <div className="text-primary font-bold">₹{item.price}</div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleUpdateCartQty(item.id, item.quantity - 1)}
                                className="p-1 hover:bg-muted rounded transition-colors"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="w-8 text-center font-bold">{item.quantity}</span>
                              <button
                                onClick={() => handleUpdateCartQty(item.id, item.quantity + 1)}
                                className="p-1 hover:bg-muted rounded transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleRemoveFromCart(item.id)}
                                className="ml-2 text-destructive hover:text-destructive/80"
                              >
                                <X className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border border-border rounded-lg p-6 h-fit space-y-4">
                    <h3 className="font-bold text-lg">Order Summary</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>₹{totalPrice}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery</span>
                        <span>₹40</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax</span>
                        <span>₹{Math.round(totalPrice * 0.05)}</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between font-bold text-base">
                        <span>Total</span>
                        <span className="text-primary">₹{totalPrice + 40 + Math.round(totalPrice * 0.05)}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setCurrentScreen("checkout")}
                      className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary/90 transition-colors font-bold"
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentScreen === "checkout" && (
              <div className="max-w-2xl mx-auto px-4 py-8">
                <h2 className="text-3xl font-bold mb-6">Checkout</h2>
                <div className="space-y-6">
                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Delivery Address</h3>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Street Address"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
                      />
                      <input
                        type="text"
                        placeholder="City"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
                      />
                      <input
                        type="text"
                        placeholder="Zip Code"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
                      />
                    </div>
                  </div>

                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Payment Method</h3>
                    <select className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background">
                      <option>Credit/Debit Card</option>
                      <option>UPI</option>
                      <option>Wallet</option>
                      <option>Cash on Delivery</option>
                    </select>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setCurrentScreen("cart")}
                      className="flex-1 py-3 border border-border rounded-lg hover:bg-muted transition-colors font-bold"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => {
                        setCurrentScreen("tracking")
                        setCart([])
                      }}
                      className="flex-1 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-bold"
                    >
                      Place Order
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentScreen === "tracking" && (
              <div className="max-w-2xl mx-auto px-4 py-8">
                <h2 className="text-3xl font-bold mb-6">Order Tracking</h2>
                <div className="space-y-6">
                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className="text-sm text-muted-foreground">Order ID</p>
                        <p className="font-bold text-lg">#ORD001234</p>
                      </div>
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>

                    <div className="space-y-4">
                      {[
                        { status: "Order Confirmed", time: "2 mins ago", completed: true },
                        { status: "Preparing", time: "In progress", completed: true },
                        { status: "On the way", time: "5 mins", completed: false },
                        { status: "Delivered", time: "28 mins", completed: false },
                      ].map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div
                              className={`w-4 h-4 rounded-full ${
                                step.completed ? "bg-green-500" : "bg-muted-foreground"
                              }`}
                            />
                            {i < 3 && (
                              <div className={`w-1 h-8 ${step.completed ? "bg-green-500" : "bg-muted-foreground"}`} />
                            )}
                          </div>
                          <div className="pt-1">
                            <p className="font-bold">{step.status}</p>
                            <p className="text-sm text-muted-foreground">{step.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border border-border rounded-lg p-6">
                    <h3 className="font-bold mb-4">Driver Info</h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold">Raj Kumar</p>
                        <p className="text-sm text-muted-foreground">Bike • DL 01 AB 1234</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">3 mins away</p>
                        <p className="text-sm text-muted-foreground">ETA 2:45 PM</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentScreen("customer-home")}
                    className="w-full py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-bold"
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            )}

            {currentScreen === "recipes" && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("customer-home")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <h2 className="text-3xl font-bold mb-6">Recipes</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { name: "Homemade Biryani", time: "45 mins", difficulty: "Medium", image: "🍚" },
                    { name: "Butter Chicken", time: "30 mins", difficulty: "Easy", image: "🍗" },
                    { name: "Paneer Tikka", time: "40 mins", difficulty: "Medium", image: "🧀" },
                  ].map((recipe, i) => (
                    <div
                      key={i}
                      className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                    >
                      <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-5xl">
                        {recipe.image}
                      </div>
                      <div className="p-4 space-y-2">
                        <h4 className="font-bold">{recipe.name}</h4>
                        <div className="flex gap-4 text-sm text-muted-foreground">
                          <span>⏱️ {recipe.time}</span>
                          <span>📊 {recipe.difficulty}</span>
                        </div>
                        <button
                          onClick={() => handleAddToCart({ id: i, name: recipe.name, price: 199 })}
                          className="w-full mt-3 bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm font-bold"
                        >
                          Order Ingredients
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentScreen === "nutrition" && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("customer-home")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <h2 className="text-3xl font-bold mb-6">Nutrition Tracker</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Today's Goals</h3>
                    {[
                      { label: "Calories", current: 1200, goal: 2000, color: "bg-primary" },
                      { label: "Protein", current: 45, goal: 60, color: "bg-accent" },
                      { label: "Carbs", current: 200, goal: 250, color: "bg-secondary" },
                    ].map((item, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-bold">{item.label}</span>
                          <span className="text-muted-foreground">
                            {item.current}/{item.goal}g
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full ${item.color}`}
                            style={{ width: `${(item.current / item.goal) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border border-border rounded-lg p-6">
                    <h3 className="font-bold text-lg mb-4">Recent Meals</h3>
                    <div className="space-y-3">
                      {[
                        { name: "Biryani", cal: 450, time: "Lunch" },
                        { name: "Butter Chicken", cal: 350, time: "Dinner" },
                      ].map((meal, i) => (
                        <div key={i} className="flex justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <p className="font-bold text-sm">{meal.name}</p>
                            <p className="text-xs text-muted-foreground">{meal.time}</p>
                          </div>
                          <p className="font-bold">{meal.cal} cal</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentScreen === "favorites" && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("customer-home")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <h2 className="text-3xl font-bold mb-6">Favorite Restaurants</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {restaurants.map((res) => (
                    <div
                      key={res.id}
                      className="p-4 border border-border rounded-lg hover:shadow-lg transition-shadow space-y-3"
                    >
                      <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center text-4xl">
                        🍽️
                      </div>
                      <div>
                        <h4 className="font-bold">{res.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span>{res.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentScreen === "meal-planner" && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("customer-home")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <h2 className="text-3xl font-bold mb-6">Weekly Meal Planner</h2>
                <div className="grid gap-4">
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day, i) => (
                    <div key={i} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <h3 className="font-bold mb-3">{day}</h3>
                      <div className="grid grid-cols-3 gap-2">
                        {["Breakfast", "Lunch", "Dinner"].map((meal, j) => (
                          <div
                            key={j}
                            className="p-3 bg-muted rounded-lg text-sm hover:bg-muted/80 cursor-pointer transition-colors text-center"
                          >
                            <p className="font-bold text-xs mb-1">{meal}</p>
                            <p className="text-muted-foreground text-xs">Click to add</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-bold">
                  Generate Grocery List
                </button>
              </div>
            )}

            {currentScreen === "profile" && (
              <div className="max-w-2xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("customer-home")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <h2 className="text-3xl font-bold mb-6">My Profile</h2>
                <div className="space-y-6">
                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                        JD
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">John Doe</h3>
                        <p className="text-muted-foreground">john@example.com</p>
                      </div>
                    </div>
                  </div>

                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Addresses</h3>
                    <div className="p-4 bg-muted rounded-lg flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-sm">Home</p>
                        <p className="text-sm text-muted-foreground">123 Main St, City, 12345</p>
                      </div>
                    </div>
                  </div>

                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Recent Orders</h3>
                    <div className="space-y-2">
                      <div className="p-3 bg-muted rounded-lg text-sm">
                        <p className="font-bold">#ORD001234 • ₹449</p>
                        <p className="text-xs text-muted-foreground">2 days ago</p>
                      </div>
                      <div className="p-3 bg-muted rounded-lg text-sm">
                        <p className="font-bold">#ORD001233 • ₹599</p>
                        <p className="text-xs text-muted-foreground">5 days ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Vendor Screens */}
        {userRole === "vendor" && (
          <div>
            {currentScreen === "vendor-dashboard" && (
              <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold">Vendor Dashboard</h2>
                  <p className="text-muted-foreground">Welcome back, {vendorData.storeName}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="border border-border rounded-lg p-4 space-y-2">
                    <p className="text-sm text-muted-foreground">Today's Orders</p>
                    <p className="text-3xl font-bold text-primary">12</p>
                  </div>
                  <div className="border border-border rounded-lg p-4 space-y-2">
                    <p className="text-sm text-muted-foreground">Revenue Today</p>
                    <p className="text-3xl font-bold text-primary">₹4,290</p>
                  </div>
                  <div className="border border-border rounded-lg p-4 space-y-2">
                    <p className="text-sm text-muted-foreground">Rating</p>
                    <p className="text-3xl font-bold text-primary">4.8</p>
                  </div>
                  <div className="border border-border rounded-lg p-4 space-y-2">
                    <p className="text-sm text-muted-foreground">Menu Items</p>
                    <p className="text-3xl font-bold text-primary">{menuItems.length}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Quick Actions</h3>
                    <div className="space-y-2">
                      {[
                        { label: "Manage Storefront", screen: "vendor-storefront" },
                        { label: "Manage Menu", screen: "vendor-menu" },
                        { label: "View Orders", screen: "vendor-orders" },
                        { label: "View Reports", screen: "vendor-reports" },
                      ].map((action, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentScreen(action.screen as Screen)}
                          className="w-full text-left p-3 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors"
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Recent Orders</h3>
                    <div className="space-y-3">
                      {orders.slice(0, 3).map((order) => (
                        <div key={order.id} className="p-3 border border-border rounded-lg text-sm">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-bold">#{order.id}</p>
                              <p className="text-xs text-muted-foreground">{order.customer}</p>
                            </div>
                            <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-bold capitalize">
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentScreen === "vendor-storefront" && (
              <div className="max-w-2xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("vendor-dashboard")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <h2 className="text-3xl font-bold mb-6">Manage Storefront</h2>
                <div className="border border-border rounded-lg p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Store Logo</label>
                    <div className="h-32 bg-muted rounded-lg flex items-center justify-center border-2 border-dashed cursor-pointer hover:bg-muted/80 transition-colors">
                      <div className="text-center">
                        <p className="text-2xl mb-2">🖼️</p>
                        <p className="text-sm text-muted-foreground">Click to upload logo</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Store Description</label>
                    <textarea
                      placeholder="Describe your restaurant..."
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background h-24"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Contact Phone</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Address</label>
                    <input
                      type="text"
                      placeholder="123 Main Street, City, PIN"
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
                    />
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-bold text-blue-900">Storefront Status: Approved</p>
                      <p className="text-blue-800 text-xs">Your storefront is visible to customers</p>
                    </div>
                  </div>

                  <button className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary/90 transition-colors font-bold">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {currentScreen === "vendor-menu" && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("vendor-dashboard")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold">Manage Menu</h2>
                  <button
                    onClick={() => {
                      const newItem = {
                        name: "New Dish",
                        price: 299,
                        category: "Main Course",
                        ingredients: "To be filled",
                      }
                      handleAddMenuItem(newItem)
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                    Add Item
                  </button>
                </div>

                <div className="space-y-3">
                  {menuItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center text-2xl">
                          {item.image}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">{item.ingredients}</p>
                          <p className="text-primary font-bold mt-1">₹{item.price}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteMenuItem(item.id)}
                        className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentScreen === "vendor-orders" && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("vendor-dashboard")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <h2 className="text-3xl font-bold mb-6">Order Management</h2>

                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-border rounded-lg p-6 space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-lg">Order #{order.id}</h3>
                          <p className="text-sm text-muted-foreground">{order.customer}</p>
                        </div>
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold capitalize">
                          {order.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Items</p>
                          <p className="font-bold">{order.items}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Total</p>
                          <p className="font-bold">₹{order.total}</p>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground block mb-2">Update Status</label>
                        <select
                          value={order.status}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background capitalize"
                        >
                          <option value="pending">Pending</option>
                          <option value="preparing">Preparing</option>
                          <option value="ready">Ready</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentScreen === "vendor-reports" && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("vendor-dashboard")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <h2 className="text-3xl font-bold mb-6">Reports & Analytics</h2>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Sales Summary</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Total Sales</span>
                          <span className="font-bold">₹28,450</span>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Total Orders</span>
                          <span className="font-bold">142</span>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Avg Order Value</span>
                          <span className="font-bold">₹200</span>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Avg Rating</span>
                          <span className="font-bold">4.8 ⭐</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Top Selling Items</h3>
                    <div className="space-y-3">
                      {[
                        { name: "Biryani", count: 45, revenue: "₹13,455" },
                        { name: "Butter Chicken", count: 38, revenue: "₹13,262" },
                        { name: "Paneer Tikka", count: 32, revenue: "₹7,968" },
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                          <div>
                            <p className="font-bold text-sm">{item.name}</p>
                            <p className="text-xs text-muted-foreground">{item.count} orders</p>
                          </div>
                          <p className="font-bold text-sm text-primary">{item.revenue}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border border-border rounded-lg p-6">
                  <h3 className="font-bold text-lg mb-4">Date Range Filter</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <input
                      type="date"
                      className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
                    />
                    <input
                      type="date"
                      className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-background"
                    />
                  </div>
                  <button className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition-colors font-bold">
                    Download Report
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Admin Screens */}
        {userRole === "admin" && (
          <div>
            {currentScreen === "admin-dashboard" && (
              <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold">Admin Dashboard</h2>
                  <p className="text-muted-foreground">Platform Overview & Management</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  {[
                    { label: "Total Users", value: "2,540", icon: Users },
                    { label: "Total Orders", value: "12,450", icon: ShoppingCart },
                    { label: "Total Revenue", value: "₹28.5L", icon: DollarSign },
                    { label: "Pending Vendors", value: "8", icon: AlertCircle },
                  ].map((stat, i) => {
                    const Icon = stat.icon
                    return (
                      <div key={i} className="border border-border rounded-lg p-4 space-y-2">
                        <div className="flex justify-between items-start">
                          <p className="text-sm text-muted-foreground">{stat.label}</p>
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <p className="text-3xl font-bold text-primary">{stat.value}</p>
                      </div>
                    )
                  })}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Quick Actions</h3>
                    <div className="space-y-2">
                      {[
                        { label: "Manage Vendors", screen: "admin-vendors" },
                        { label: "View Analytics", screen: "admin-analytics" },
                      ].map((action, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentScreen(action.screen as Screen)}
                          className="w-full text-left p-3 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors"
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Recent Activity</h3>
                    <div className="space-y-3">
                      {[
                        { text: "New vendor registered", time: "5 mins ago" },
                        { text: "Order #1245 completed", time: "12 mins ago" },
                        { text: "User feedback received", time: "1 hour ago" },
                      ].map((activity, i) => (
                        <div key={i} className="p-3 bg-muted rounded-lg text-sm">
                          <p className="font-bold">{activity.text}</p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentScreen === "admin-vendors" && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("admin-dashboard")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <h2 className="text-3xl font-bold mb-6">Vendor Management</h2>

                <div className="space-y-4">
                  {[
                    { id: 1, name: "The Golden Fork", status: "approved", registeredDate: "2024-01-15" },
                    { id: 2, name: "Pizza Paradise", status: "pending", registeredDate: "2024-02-10" },
                    { id: 3, name: "Spice Route", status: "approved", registeredDate: "2024-01-20" },
                  ].map((vendor) => (
                    <div
                      key={vendor.id}
                      className="border border-border rounded-lg p-4 flex justify-between items-center"
                    >
                      <div>
                        <h4 className="font-bold">{vendor.name}</h4>
                        <p className="text-xs text-muted-foreground">Registered: {vendor.registeredDate}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                            vendor.status === "approved"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {vendor.status}
                        </span>
                        {vendor.status === "pending" && (
                          <button className="px-3 py-1 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary/90 transition-colors">
                            Approve
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentScreen === "admin-analytics" && (
              <div className="max-w-7xl mx-auto px-4 py-8">
                <button
                  onClick={() => setCurrentScreen("admin-dashboard")}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <h2 className="text-3xl font-bold mb-6">Platform Analytics</h2>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Orders by Day</h3>
                    <div className="space-y-3">
                      {[
                        { day: "Monday", orders: 145, revenue: "₹28,900" },
                        { day: "Tuesday", orders: 132, revenue: "₹26,400" },
                        { day: "Wednesday", orders: 156, revenue: "₹31,200" },
                        { day: "Thursday", orders: 128, revenue: "₹25,600" },
                      ].map((data, i) => (
                        <div key={i} className="flex justify-between items-center">
                          <div>
                            <p className="font-bold text-sm">{data.day}</p>
                            <p className="text-xs text-muted-foreground">{data.orders} orders</p>
                          </div>
                          <p className="font-bold text-sm text-primary">{data.revenue}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border border-border rounded-lg p-6 space-y-4">
                    <h3 className="font-bold text-lg">Top Cuisines</h3>
                    <div className="space-y-3">
                      {[
                        { cuisine: "Indian", percentage: 35 },
                        { cuisine: "Italian", percentage: 25 },
                        { cuisine: "Chinese", percentage: 20 },
                        { cuisine: "Fast Food", percentage: 20 },
                      ].map((data, i) => (
                        <div key={i} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="font-bold">{data.cuisine}</span>
                            <span className="text-muted-foreground">{data.percentage}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: `${data.percentage}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    )
  }

  return null
}

// Placeholder for Calendar component if it's not defined elsewhere
function Calendar({ className }: { className?: string }) {
  return <div className={className}>📅</div>
}
