import dotenv from "dotenv";
dotenv.config()

import express from "express"
import authRoutes  from "./routes/auth.routes"
import userRoutes from "./routes/user.routes"
import swaggerSpec from "./config/swagger";
import swaggerUi from "swagger-ui-express";

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.get("/health", (req, res) => {
    res.json({status: "ok"})
})
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes);
app.listen(PORT, () => {
    console.log(`app running on http://localhost:${PORT}`)
})