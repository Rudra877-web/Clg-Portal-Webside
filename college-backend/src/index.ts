import express from "express";
import "reflect-metadata";
import customerRoutes from "./routes/customer.routes";
import dotenv from "dotenv";
const cors = require("cors");
import { AppDataSource } from "./config/db-connection";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
// ✅ Middleware to log all incoming requests
app.use((req, res, next) => {
  console.log("==================================");
  console.log("📥 Incoming Request:");
  console.log("➡️ Method:", req.method);
  console.log("➡️ URL:", req.originalUrl);
  console.log("➡️ Headers:", req.headers);
  console.log("➡️ Query:", req.query);
  console.log("➡️ Params:", req.params);
  console.log("➡️ Body:", req.body);
  console.log("==================================");
  next();
});
app.use("/api", customerRoutes);

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Database connected");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((error:any) => console.error("❌ Error connecting to database:", error));
