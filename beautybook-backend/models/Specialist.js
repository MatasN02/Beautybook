
const mongoose = require("mongoose");

const SpecialistSchema = new mongoose.Schema({
  name:String,
  category:String,
  description:String,
  rating:{
    type:Number,
    default:0
  },
  price:Number,
  location:String
});

module.exports = mongoose.model("Specialist",SpecialistSchema);
