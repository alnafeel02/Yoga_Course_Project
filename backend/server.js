require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth.js'); // User routes
const adminAuthRoutes = require('./routes/adminRoutes.js'); // Admin routes
const courseRoutes = require('./routes/courseRoutes'); 
const enrollmentRoutes = require("./routes/enrollments");
const loginActivityRoutes = require('./routes/loginActivityRoutes.js');
const bookingRoutes = require("./routes/bookingRoutes");
const notificationRoutes = require("./routes/notificationRoutes");



const app = express();

// Connect to database
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: ["http://localhost:5173", "https://yoga-course-project.vercel.app"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// Routes
app.use('/api/auth', authRoutes); // /api/auth/login, /api/auth/signup
app.use('/api/admin/auth', adminAuthRoutes); // /api/admin/auth/login
app.use('/api/courses', courseRoutes); 
app.use("/api/enrollments", enrollmentRoutes);
app.use('/api/login-activity', loginActivityRoutes);
app.use("/api", bookingRoutes);
app.use("/api", notificationRoutes);



// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Server is running' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Server error'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});