import express from "express";
import mongoose from "mongoose";
import bodyParser from "express";
import userRouter from "./Routes/user.js";
import productRouter from "./Routes/product.js";
import cartRouter from "./Routes/cart.js";
import addressRouter from "./Routes/address.js";
import cors from "cors";
import paymentRouter from "./Routes/payment.js";
import Razorpay from "razorpay";

const app = express();

app.use(bodyParser.json());

app.use(
  cors({
    origin: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// home testing route
app.get("/", (req, res) => res.json({ message: "This is home route" }));

//user Router
app.use("/api/user", userRouter);

// product Router
app.use("/api/product", productRouter);

// Cart Router
app.use("/api/cart", cartRouter);

// Address Router
app.use("/api/address", addressRouter);

// Payment router

app.use("/api/payment", paymentRouter);

mongoose
  .connect(
    "mongodb+srv://vvraut988:M38N4Z091VbTpz2J@cluster0.fh8s5.mongodb.net/",
    {
      dbName: "Mern-E-Commerce-Project",
    }
  )
  .then(() => console.log(`Mongodb connected successfully...!!`))
  .catch((error) => console.log(err));


const port = 1400;
app.listen(port, () => console.log(`Server is running on port ${port}`));
