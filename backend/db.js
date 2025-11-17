var mongoose = require("mongoose")
var cn = mongoose.connect("mongodb://localhost:27017/fooddb").then(() => {
    console.log("Connected to mongodb")
})
module.exports = cn
