import express from "express";
import cors from "cors";
import { createPool } from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const allowedOrigins = [
  "http://localhost:5500",
  "http://127.0.0.1:5500",
  "http://localhost:5173", // Vite default
  "http://127.0.0.1:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

// Fix CORS configuration
app.use(cors({
  origin: (origin, cb) => {
    // Allow requests with no origin (mobile apps, Postman, curl)
    if (!origin) return cb(null, true);
    
    // Check if origin is allowed
    if (allowedOrigins.includes(origin)) {
      return cb(null, true);
    }
    
    // Instead of throwing error, reject with false
    console.warn(`CORS blocked origin: ${origin}`);
    return cb(null, false); // Changed from cb(new Error(...))
  },
  credentials: true, // Add this if you're using cookies/auth
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

const db = createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "formsubmit",
  port: Number(process.env.DB_PORT || 3307),
  waitForConnections: true,
  connectionLimit: 10,
});

// Test database connection
db.getConnection()
  .then(conn => {
    console.log("✓ Database connected");
    conn.release();
  })
  .catch(err => {
    console.error("✗ Database connection failed:", err.message);
  });

app.post('/contactus', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message ) {
            return res.status(400).json({ message: "All fields are required." });
        }

        const sql = "INSERT INTO contactus (name, email, message) VALUES (?, ?, ?)";

        const [result] = await db.query(sql, [
            name.trim(),
            email.trim(),
            message.trim()
        ]);

        return res.status(201).json({
            id: result.insertId,
            message: "Form submitted successfully!"
        });
    } catch (err) {
        console.error("CONTACTUS ERROR:", err);
        return res.status(500).json({ message: "Server error" });
    }
});

app.post("/booking", async (req, res) => {
  try {
    const { bookingDate, bookingTimes, name, email, countryCode, phoneNum, message } = req.body;

    // Basic validation
    if (!bookingDate || !bookingTimes || !name || !email || !countryCode || !phoneNum) {
      return res.status(400).json({ message: "Missing required fields." });
    }

    // bookingTimes validation
    if (!Array.isArray(bookingTimes) || bookingTimes.length === 0) {
      return res.status(400).json({ message: "Please select at least one time slot." });
    }

    // email check
    if (!String(email).includes("@")) {
      return res.status(400).json({ message: "Invalid email address." });
    }

    // Convert array -> JSON string
    const timesJson = JSON.stringify(bookingTimes);

    const sql = `
      INSERT INTO booking
        (bookingDate, bookingTimes, name, email, countryCode, phoneNum, message)
      VALUES
        (?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(sql, [
      bookingDate,                
      timesJson,  
      name.trim(),
      email.trim(),
      String(countryCode).trim(),
      String(phoneNum).trim(),
      message ? message.trim() : null,
    ]);

    return res.status(201).json({
      id: result.insertId,
      message: "Booking submitted successfully!",
    });
  } catch (err) {
    console.error("BOOKING ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✓ Server running on http://localhost:${PORT}`);
});