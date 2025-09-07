const mongoose = require("mongoose")

const connectDb = async () => {
    await mongoose.connect(process.env.MONGO_URL)
    .then(()=>console.log("connected to db  successfully"))
}

module.exports=connectDb