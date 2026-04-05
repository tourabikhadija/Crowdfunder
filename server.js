import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";

// Import routes
import userRoutes from "./Routes/userRoutes.js";
import projetRoutes from "./Routes/projetRoutes.js";
import investmentRoutes from "./Routes/investmentRoutes.js";
import adminRoutes from "./Routes/adminRoutes.js";

const app = express();
app.use(express.json());




// connexion mongo
mongoose
.connect("mongodb://localhost:27017/SubLedger")
.then(()=> {
    console.log("connected to database!");

})
.catch((err) =>{
    console.error("MongoDb connection error:", err);
});

// Routes
app.use("/api/users", userRoutes);
app.use("/api/projets", projetRoutes);
app.use("/api/investments", investmentRoutes);
app.use("/api/admin", adminRoutes);



app.listen(5000, () =>{
    console.log("server is started");
});

