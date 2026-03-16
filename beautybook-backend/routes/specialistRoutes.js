
const express = require("express");
const router = express.Router();

const {
  getSpecialists,
  searchSpecialists
} = require("../controllers/specialistController");

router.get("/", getSpecialists);
router.get("/search", searchSpecialists);

module.exports = router;
