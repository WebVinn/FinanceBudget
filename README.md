# Budget App

A full-stack budget tracking application with expense prediction features.

## Features

- User authentication (register/login)
- Transaction management
- Budget tracking
- Expense prediction based on spending patterns
- Interactive dashboard

## Setup

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with:
   ```
   MONGO_URI=mongodb://localhost:27017/budget-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

1. Make sure MongoDB is running on your system
2. Start both backend and frontend servers
3. Open http://localhost:3000 in your browser
4. Register a new account or login
5. Start adding transactions and managing your budget

## API Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/transactions` - Get transactions for a month
- `POST /api/transactions` - Add new transaction
- `GET /api/budgets/:month` - Get budget for a month
- `POST /api/budgets` - Create/update budget
- `GET /api/predict` - Get spending predictions
