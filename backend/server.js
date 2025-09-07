const express = require("express")
const app = express()
const dotenv=require("dotenv").config()
const connectDb=require("./config/connectionDb")
const cors=require("cors")

app.use(cors({
  origin: "http://localhost:5173",  // Allow your frontend
  methods: ["GET", "POST", "PUT", "DELETE"], 
  credentials: true
}));
app.use(express.static("public"))
const PORT=process.env.PORT || 3000
connectDb()
app.use(express.json())
app.use("/recipe", require("./routes/recipe")  )
app.use("/user", require("./routes/user") )
app.listen(PORT, (err)=>{
    console.log(err || `Server is running on port ${PORT}`)
})