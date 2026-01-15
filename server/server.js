import express from "express";
import "dotenv/config";
import cors from "cors";
import cookieparser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRouter from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";

const app = express();

const port = process.env.PORT || 3000;
connectDB();
app.use(express.json());
app.use(cookieparser());
app.use(cors({ credentials: true, origin: "http://localhost:5173" }));

app.get("/", (req, res) => {
  const id = req.params.id;
  res.status(200).send(`your id is ${id}`);
});
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
