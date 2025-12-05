import express from "express";
import userRouter from "./routes/user.route.js"

const app = express(); // creates express app

//parse incoming request
app.use(express.json());

// routes declaration
app.use("/api/v1/users", userRouter);

export default app;