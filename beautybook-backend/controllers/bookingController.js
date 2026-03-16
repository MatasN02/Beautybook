
const Booking = require("../models/Booking");

exports.createBooking = async(req,res)=>{

  const {specialistId,date,time} = req.body;

  const booking = new Booking({
    userId:req.user.id,
    specialistId,
    date,
    time
  });

  await booking.save();

  res.json({
    message:"Booking created"
  });

};

exports.cancelBooking = async(req,res)=>{

  const {id}=req.params;

  await Booking.findByIdAndUpdate(id,{
    status:"cancelled"
  });

  res.json({
    message:"Booking cancelled"
  });

};
