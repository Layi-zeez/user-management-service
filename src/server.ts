import dotenv from "dotenv";
import express from "express"
import authRoutes  from "./routes/auth.routes"
import userRoutes from "./routes/user.routes"
dotenv.config()

const app = express()

app.use(express.json())
app.get("/health", (req, res) => {
    res.json({status: "ok"})
})
const PORT = process.env.PORT || 3000
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes);
app.listen(PORT, () => {
    console.log(`app running on http://localhost:${PORT}`)
})