const express = require("express");
const router = express.Router();
const controller = require("../controllers/recipeController");

router.get("/recipes", controller.getRecipes);
router.get("/recipes/search", controller.searchRecipes);

module.exports = router;
