# Library Management System - Frontend

A modern, responsive React-TypeScript frontend for a comprehensive library management system. This application provides an intuitive interface for users to browse, checkout, and manage books, while offering administrators powerful tools for library management.

## 🚀 Features

### User Features
- **📚 Book Browsing & Search**: Browse books by category or search by title/author
- **📖 Book Details & Reviews**: View detailed book information and read/write reviews
- **✅ Book Checkout System**: Checkout up to 5 books with due date tracking
- **🔄 Loan Management**: View current loans, renew books, and return books
- **📈 Reading History**: Track borrowing history and past activities
- **💳 Fee Payment**: Pay outstanding fees using Stripe integration
- **💬 Messaging**: Communicate with library administrators

### Admin Features
- **📚 Book Management**: Add new books and manage inventory quantities
- **📊 Library Dashboard**: Monitor library operations and user activities
- **💬 Message Center**: Respond to user inquiries and manage communications

### Authentication & Security
- **🔐 JWT Authentication**: Secure login/registration system
- **🛡️ Protected Routes**: Role-based access control (User/Admin)
- **🔄 Auto-Logout**: Automatic session management

## 🛠️ Technologies Used

- **Frontend Framework**: React 18 with TypeScript
- **Routing**: React Router DOM
- **HTTP Client**: Axios with request/response interceptors
- **Payment Processing**: Stripe React integration
- **Styling**: Bootstrap 5 with custom CSS
- **State Management**: React Context API
- **Build Tool**: Create React App

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Library Management Backend API running

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd library-app-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   - Create a `.env` file in the root directory
   - Configure the backend API URL:
     ```env
     REACT_APP_API_BASE_URL=http://localhost:8080/api
     ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Access the application**
   - Open your browser and navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── Auth/                    # Authentication components
├── components/              # Reusable components
├── context/                 # React Context providers
├── Images/                  # Static images and assets
├── layouts/                 # Page layouts and major components
│   ├── BookCheckoutPage/    # Book details and checkout
│   ├── HomePage/            # Landing page components
│   ├── ManageLibraryPage/   # Admin management tools
│   ├── MessagesPage/        # User-admin messaging
│   ├── NavbarAndFooter/     # Navigation components
│   ├── PaymentPage/         # Stripe payment integration
│   ├── SearchBooksPage/     # Book search functionality
│   ├── ShelfPage/           # User's borrowed books
│   └── Utils/               # Utility components
├── lib/                     # API configuration and services
├── models/                  # TypeScript interfaces and models
└── App.tsx                  # Main application component
```

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (irreversible)

## 🔐 Authentication Flow

The application uses JWT-based authentication with the following features:
- User registration and login
- Automatic token management
- Protected routes for authenticated users
- Admin-only routes for administrative functions
- Automatic logout on token expiration

## 💳 Payment Integration

Stripe integration for fee payments:
- Secure card processing
- Real-time payment validation
- Mock payment support for development
- Automatic fee calculation and tracking

## 🌐 API Integration

The frontend communicates with a Spring Boot backend through a centralized API service that handles:
- Authentication endpoints
- Book management operations
- User loan and history tracking
- Payment processing
- Administrative functions

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile devices

## 🔍 Key Components

- **BookCheckoutPage**: Detailed book view with checkout and review functionality
- **SearchBooksPage**: Advanced book search with filtering
- **ShelfPage**: Personal library with loan management
- **ManageLibraryPage**: Admin dashboard for library management
- **PaymentPage**: Stripe-powered payment processing
- **MessagesPage**: User-admin communication center

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


## 🔗 Related Projects

- [Library Management Backend](https://github.com/mmj05/library-app-backend) - Spring Boot REST API


