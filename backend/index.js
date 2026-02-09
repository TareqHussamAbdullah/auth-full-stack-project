import express from "express";
import connectDB from "./db/connectDB.js";
import authRouter from "./routes/authRouter.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

console.log("Mongo URI:", process.env.MONGODB_URI); // Debug

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Helloooo");
});

app.use("/api/auth", authRouter);

app.listen(process.env.PORT || 4000, () => {
  connectDB();
  console.log(`Server is running now on port ${process.env.PORT || 4000}`);
});
