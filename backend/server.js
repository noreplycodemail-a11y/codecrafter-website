import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import enquiryRoutes from "./routes/enquiry.routes.js";
import connectDB from "./config/db.js";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://www.codecrafter.co.in",
      "https://codecrafter.co.in",
      "https://codecrafter-website.onrender.com/",
      "https://codecrafter-website.onrender.com",
      "https://www.codecrafter-website.onrender.com",
      "https://www.codecrafter-website.onrender.com/",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);

app.use(express.json({ limit: "10kb" }));

app.get("/", (req, res) => {
  res.send("CCWS Backend Running Successfully");
});

app.use("/api/academy-enquiry", enquiryRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();