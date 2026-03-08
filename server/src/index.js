import "dotenv/config";
import express from "express";
import cors from "cors";
import { authVerify } from "./middlewares/auth.middleware.js";
import authRouter from "../routes/auth.route.js";
import serviceRouter from "../routes/service.route.js";
import bookingRouter from "../routes/booking.route.js";
import userRouter from "../routes/user.route.js";
import categoryRouter from "../routes/category.route.js";
import searchRouter from "../routes/search.route.js"

// Log uncaught errors so nodemon doesn't show only "clean exit"
process.on("uncaughtException", (err) => {
  console.error("Uncaught exception:", err);
  process.exit(1);
});
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled rejection at:", promise, "reason:", reason);
  process.exit(1);
});

const app = express();
//middleware
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

//routes entry
app.use("/api/user", authRouter);
app.use("/api/service", authVerify, serviceRouter);
app.use("/api/booking", authVerify, bookingRouter);
app.use("/api/customer", authVerify, userRouter);
app.use("/api/category", categoryRouter);
app.use("/api/search", searchRouter);


const port = process.env.PORT ?? 3000;

const server = app.listen(port, () => {
  console.log(`Server is running at : http://localhost:${port}`);
});

server.on("error", (err) => {
  console.error("Server failed to start:", err.message);
  process.exit(1);
});
