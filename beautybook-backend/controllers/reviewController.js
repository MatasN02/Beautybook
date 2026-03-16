
const Review = require("../models/Review");

exports.addReview = async(req,res)=>{

  const {specialistId,rating,comment}=req.body;

  const review = new Review({
    userId:req.user.id,
    specialistId,
    rating,
    comment
  });

  await review.save();

  res.json({
    message:"Review added"
  });

};

exports.getReviews = async(req,res)=>{

  const reviews = await Review.find({
    specialistId:req.params.id
  });

  res.json(reviews);

};
