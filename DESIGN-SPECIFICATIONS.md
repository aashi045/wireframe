# Food Delivery Platform - Design Specifications

## 1. Landing Page
- Hero section with role selection (Customer, Vendor, Admin)
- Three main CTA buttons
- Background image/gradient
- Footer with app info

## 2. Authentication Screens
### Login Screen
- Email/phone input
- Password input with visibility toggle
- "Remember me" checkbox
- "Forgot password?" link
- Login button
- Sign up redirect link

### Signup Screen (Customer)
- Name input
- Email input
- Phone input
- Password input with visibility toggle
- Confirm password input
- Address input
- Sign up button
- Login redirect link

### Vendor Signup
- Business name input
- Business type dropdown
- Owner name input
- Email input
- Phone input
- GST/Tax ID input
- Business address input
- Document upload field
- Password input
- Submit button

## 3. Customer Screens
### Home Screen
- Search bar at top
- Filter chips (Cuisines, Distance, Rating, etc.)
- Restaurant cards with:
  - Restaurant image
  - Restaurant name
  - Rating and review count
  - Cuisine type
  - Delivery time
  - Delivery fee
- Pagination or infinite scroll

### Restaurant Detail Screen
- Restaurant header with image and info
- Restaurant name, rating, distance, delivery time
- About section
- Menu categories as tabs
- Menu items with:
  - Item image
  - Item name
  - Description
  - Price
  - "Add to cart" button
  - Quantity selector

### Cart Screen
- List of items added:
  - Item name
  - Quantity
  - Unit price
  - Total price
  - Remove button
- Subtotal
- Delivery fee
- Tax
- Total amount
- Promo code input field
- Checkout button

### Checkout Screen
- Delivery address with change option
- Phone number
- Payment method selection (Cash/Card/Wallet)
- Order summary
- Place Order button
- Order confirmation message

### Order Tracking Screen
- Order ID and timestamp
- Order status timeline:
  - Confirmed
  - Preparing
  - Ready for pickup
  - Out for delivery
  - Delivered
- Vendor info (name, image, phone)
- Delivery partner info and current location
- Estimated delivery time
- "Contact vendor" and "Contact driver" buttons

### Recipes Screen
- Search bar
- Recipe cards with:
  - Recipe image
  - Recipe name
  - Cuisine type
  - Prep time
  - Difficulty level
- Recipe detail view with:
  - Full image
  - Ingredients list with checkboxes
  - Instructions
  - Nutrition info
  - "Order ingredients" button

### Nutrition Tracker Screen
- Daily nutrition summary:
  - Calories consumed vs goal
  - Protein, Carbs, Fats breakdown
  - Progress bars for each macro
- Food log list showing:
  - Time
  - Food item
  - Calories/macros
- Add food button
- Date selector for different days

### Meal Planner Screen
- Week view (Monday-Sunday)
- Daily meal slots:
  - Breakfast
  - Lunch
  - Snacks
  - Dinner
- Add meal button for each slot
- Meal suggestions based on preferences
- Auto-calculate daily nutrition

### Favorites Screen
- List of favorited restaurants
- List of favorited recipes
- Each with image, name, rating
- Remove from favorites button

### Profile Screen
- User avatar and name
- Email and phone display
- Address list with manage option
- Payment methods
- Order history (last 5 orders)
- Settings link
- Logout button

## 4. Vendor Screens
### Vendor Dashboard
- Welcome message with store name
- Key stats cards:
  - Total orders (today/this month)
  - Total revenue
  - Average rating
  - Total customers
- Recent orders table:
  - Order ID
  - Customer name
  - Amount
  - Status
  - Action button
- Quick links to other sections

### Vendor Signup
- Business name
- Business type
- Owner name
- Email
- Phone
- GST/Tax ID
- Business address
- Document upload
- Bank details
- Submit for approval button

### Storefront Setup
- Logo upload
- Restaurant name
- Description/About
- Cuisine types (multi-select)
- Operating hours
- Address
- Phone number
- Website link
- Social media links
- Delivery area (map selector)
- Save button
- Preview storefront button

### Menu Management
- Add category button
- List of categories with edit/delete options
- Menu items table with:
  - Item image
  - Item name
  - Category
  - Price
  - Availability toggle
  - Edit button
  - Delete button
- Add new item button with form:
  - Item name
  - Description
  - Category dropdown
  - Price
  - Image upload
  - Ingredients list
  - Is veg/non-veg toggle
  - Save button

### Order Management
- Filter tabs: All, New, Preparing, Ready, Out for Delivery
- Order cards showing:
  - Order ID and timestamp
  - Customer name and phone
  - Items ordered with quantities
  - Total amount
  - Status dropdown (Pending → Preparing → Ready → Delivered)
  - Mark as ready button
  - Assign delivery button
  - View details button
- Order detail modal with full information

### Reports & Analytics
- Date range selector
- Key metrics cards:
  - Total orders
  - Total revenue
  - Average order value
  - Average rating
- Charts:
  - Revenue trend (line chart)
  - Top selling items (bar chart)
  - Order timeline (line chart)
- Top dishes table:
  - Dish name
  - Orders count
  - Revenue generated
- Customer ratings and feedback section
- Export report button

## 5. Admin Screens
### Admin Dashboard
- Platform metrics:
  - Total users (Customers, Vendors)
  - Total orders
  - Total revenue
  - Platform growth %
- Charts:
  - Active vendors trend
  - Daily orders
  - Revenue trend
- Recent activity log
- Alerts/Issues section

### Vendor Approvals
- Pending vendors table:
  - Vendor name
  - Business type
  - Application date
  - Documents
  - View details button
  - Approve button
  - Reject button
- Approved vendors list
- Rejected vendors list with rejection reason

### Analytics & Reports
- Filters: Date range, vendor, category
- Metrics:
  - Total transactions
  - Total revenue
  - Average order value
  - New vendors this period
  - New customers this period
- Charts and data exports

## 6. Color Palette
- Primary: #e74c3c (Red/Orange - Zomato/Swiggy style)
- Secondary: #f39c12 (Orange accent)
- Success: #27ae60 (Green)
- Danger: #c0392b (Dark red)
- Background: #ffffff (White)
- Text Dark: #2c3e50
- Text Light: #7f8c8d
- Border: #ecf0f1
- Disabled: #95a5a6

## 7. Typography
- Headings: Poppins or Inter (bold, sizes: 32px, 24px, 20px, 16px)
- Body: Inter or Roboto (regular, sizes: 14px, 16px)
- Buttons: 16px, semi-bold

## 8. Spacing & Sizing
- Padding: 8px, 12px, 16px, 24px, 32px
- Margin: Same as padding
- Card border-radius: 8px
- Button border-radius: 6px
- Card shadow: 0 2px 8px rgba(0,0,0,0.1)

## 9. Components
- Buttons: Primary, Secondary, Danger (sizes: small, medium, large)
- Input fields: Text, Email, Password, Number, Select, Textarea
- Cards: Restaurant card, Menu item card, Order card
- Modals: Confirmation, Forms, Details
- Tabs: Category tabs, Status tabs
- Badges: Status, Rating, Cuisine type
- Dropdowns: Filters, Actions

## 10. Navigation Flow
### Customer Flow
Landing → Login/Signup → Home → Browse Restaurants → View Menu → Add to Cart → Checkout → Order Tracking → Profile

### Vendor Flow
Landing → Vendor Signup → Approval → Dashboard → Setup Storefront → Manage Menu → Manage Orders → View Reports

### Admin Flow
Landing → Admin Login → Dashboard → Approve Vendors → View Analytics
