var mongoose = require("mongoose")
var itemSchema = new mongoose.Schema({
    itemimage: String,
    itemid: String,
    itemname: String,
    type: String,
    price: Number,
    description: String,
    serveno: Number
})
var Item = mongoose.model('item', itemSchema)
module.exports = Item