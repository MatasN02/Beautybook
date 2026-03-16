
const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  specialistId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Specialist"
  },
  date:String,
  time:String,
  status:{
    type:String,
    default:"booked"
  }
},{timestamps:true});

module.exports = mongoose.model("Booking",BookingSchema);
