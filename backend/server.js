const express = require("express")
const cors = require("cors")

const authRoutes = require("./routes/auth")
const notesRoutes = require("./routes/notes")

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/notes", notesRoutes)

// Server
app.listen(3000, () => {
    console.log("Server berjalan di port 3000")
})