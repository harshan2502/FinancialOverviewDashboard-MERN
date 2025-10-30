# Financial Overview Dashboard - MERN Stack

A modern, responsive financial management application built with the MERN stack (MongoDB, Express.js, React, Node.js) that helps users track their budget categories, allocate amounts, and monitor spending.

## 🚀 Features

- **User Authentication**: Secure login and registration system with JWT tokens
- **Category Management**: Create, view, update, and delete budget categories
- **Budget Tracking**: Set allocated amounts and track spending for each category
- **Financial Summary**: Real-time overview of total allocated, spent, and remaining amounts
- **Modern UI**: Glassmorphism design with smooth animations and responsive layout
- **Role-Based Access**: User and admin roles (admin features ready for future implementation)

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Modern icons
- **React Toastify** - Notifications
- **Context API** - State management

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Final_Project
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/financial_dashboard
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Database Setup
Make sure MongoDB is running on your system:
```bash
# For Windows (if MongoDB is installed as a service)
net start MongoDB

# For macOS/Linux
sudo systemctl start mongod
```

### 5. Running the Application

#### Start Backend Server
```bash
cd backend
npm run dev
# Server will run on http://localhost:5000
```

#### Start Frontend Development Server
```bash
cd frontend
npm start
# Application will open on http://localhost:3000
```

## 📱 Usage

### Getting Started
1. **Register**: Create a new account with your name, email, and password
2. **Login**: Sign in with your credentials
3. **Add Categories**: Create budget categories (e.g., Food, Rent, Entertainment)
4. **Set Budgets**: Allocate amounts for each category
5. **Track Spending**: Update spent amounts and monitor your budget

### Key Features
- **Dashboard Overview**: View all categories and financial summary at a glance
- **Category Cards**: Each category shows allocated, spent, and remaining amounts with progress bars
- **Real-time Updates**: Instant feedback when updating spending or adding categories
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Categories
- `GET /api/categories` - Get all user categories
- `POST /api/categories` - Create new category
- `DELETE /api/categories/:id` - Delete category
- `PUT /api/categories/:id/spent` - Update spent amount
- `GET /api/categories/summary` - Get financial summary

## 🎨 Design Features

- **Glassmorphism UI**: Modern glass-like design with backdrop blur effects
- **Gradient Backgrounds**: Beautiful color gradients throughout the interface
- **Smooth Animations**: Fade-in effects and hover animations
- **Progress Indicators**: Visual progress bars for budget tracking
- **Responsive Grid**: Adaptive layout that works on all screen sizes
- **Modern Typography**: Clean, readable fonts with proper hierarchy

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Input Validation**: Server-side validation for all inputs
- **Protected Routes**: Authentication required for dashboard access
- **CORS Configuration**: Proper cross-origin resource sharing setup

## 🚀 Future Enhancements

- **Expense Tracking**: Detailed transaction history
- **Data Visualization**: Charts and graphs for spending analysis
- **Multi-currency Support**: Handle different currencies
- **Bank Integration**: Connect with bank APIs for automatic transaction import
- **Mobile App**: React Native mobile application
- **Admin Dashboard**: Advanced admin features for user management

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Created with ❤️ for efficient financial management

## 🆘 Support

If you encounter any issues or have questions, please create an issue in the repository or contact the development team.

---

**Happy Budgeting! 💰**