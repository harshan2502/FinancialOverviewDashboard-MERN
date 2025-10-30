# Quick Setup Instructions for Financial Dashboard

## Prerequisites Check
✅ Node.js (v14+) installed
✅ MongoDB installed and running
✅ Git installed

## Step-by-Step Setup

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Environment Configuration

Create `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/financial_dashboard
JWT_SECRET=your_super_secret_jwt_key_make_it_long_and_secure
NODE_ENV=development
```

### 3. Start MongoDB
```bash
# Windows (if installed as service)
net start MongoDB

# macOS/Linux
sudo systemctl start mongod

# Or if using MongoDB Compass, just open it
```

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
✅ Backend should start on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
✅ Frontend should open automatically on http://localhost:3000

## 🎯 Testing the Application

### 1. Register a New User
- Go to http://localhost:3000
- Click "Sign up here"
- Fill in: Name, Email, Password
- Click "Create Account"

### 2. Add Your First Category
- Click "Add Category" button
- Example: Name: "Food", Amount: 5000, Description: "Monthly groceries"
- Click "Add Category"

### 3. Update Spending
- Click the edit icon on any category card
- Update the spent amount
- Click "Update"

### 4. View Summary
- Check the summary cards at the top
- See total allocated, spent, remaining, and savings rate

## 🚨 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongo --eval "db.adminCommand('ismaster')"

# If not running, start it:
# Windows: net start MongoDB
# macOS/Linux: sudo systemctl start mongod
```

### Port Already in Use
```bash
# Kill process on port 5000
npx kill-port 5000

# Kill process on port 3000
npx kill-port 3000
```

### Dependencies Issues
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 🎨 Features to Test

1. **Authentication Flow**
   - Register → Login → Dashboard → Logout

2. **Category Management**
   - Add categories with different amounts
   - Delete categories
   - Update spent amounts

3. **Financial Summary**
   - View real-time calculations
   - Check progress bars
   - Monitor savings rate

4. **Responsive Design**
   - Test on different screen sizes
   - Check mobile responsiveness

## 📱 Default Test Data

You can create these sample categories:
- **Rent**: ₹12,000 (Housing)
- **Food**: ₹5,000 (Groceries & dining)
- **Transportation**: ₹3,000 (Fuel & public transport)
- **Entertainment**: ₹2,000 (Movies, games, etc.)
- **Utilities**: ₹1,500 (Electricity, internet, etc.)

## ✅ Success Indicators

- ✅ No console errors in browser
- ✅ Backend API responses in Network tab
- ✅ Categories save and display correctly
- ✅ Summary calculations are accurate
- ✅ Authentication works (login/logout)
- ✅ Responsive design on mobile

## 🔧 Development Commands

```bash
# Backend development with auto-restart
cd backend && npm run dev

# Frontend development server
cd frontend && npm start

# Install new backend package
cd backend && npm install package-name

# Install new frontend package
cd frontend && npm install package-name
```

## 🎯 Ready for Review!

Your Financial Dashboard is now ready! The application includes:
- Modern glassmorphism UI design
- Complete authentication system
- Category management with CRUD operations
- Real-time financial summaries
- Responsive design for all devices
- Professional code structure following best practices

**Demo Flow for Review:**
1. Show registration/login
2. Add multiple categories
3. Update spending amounts
4. Demonstrate responsive design
5. Show real-time summary calculations