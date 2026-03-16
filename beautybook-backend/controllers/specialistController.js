
const Specialist = require("../models/Specialist");

exports.getSpecialists = async(req,res)=>{

  const specialists = await Specialist.find();

  res.json(specialists);

};

exports.searchSpecialists = async(req,res)=>{

  const {query} = req.query;

  const specialists = await Specialist.find({
    name:{$regex:query,$options:"i"}
  });

  res.json(specialists);

};
