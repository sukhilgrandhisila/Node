const express = require("express")
const userRoutes = require("./routes/user.routes")
const db = require("./config/db")
const cookieParser = require("cookie-parser")
const errorHandler = require("./middleware/errorHandler")
const app = express()
const helmet = require("helmet");
const cors = require("cors");

app.use(cors({
  origin: "http://localhost:5001", // frontend URL
  credentials: true               // REQUIRED for cookies
}));


app.use(helmet());
app.use(cookieParser())
app.use(express.json())

const startServer = async () => {
  await db();
}

startServer()

app.use("/users",userRoutes)
app.use("/api/auth", require("./routes/auth.routes"));

app.use(errorHandler)

app.listen(3000,(req,res) => {
  console.log("Server is Running on port 3000")
})

