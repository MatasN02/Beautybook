
const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema({
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  specialistId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Specialist"
  },
  rating:Number,
  comment:String
},{timestamps:true});

module.exports = mongoose.model("Review",ReviewSchema);
