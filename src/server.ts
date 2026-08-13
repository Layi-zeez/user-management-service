import dotenv from "dotenv";
import express from "express"

dotenv.config()

//creating the app by call express
//epress is a inbuilt fucntion that allows us to use .use .get etc
const app = express()

app.use(express.json())
app.get("/health", (req, res) => {
    res.json({status: "ok"})
})
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`app running on http://localhost:${PORT}`)
})