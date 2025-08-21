const mongoose = require("mongoose");
const fs = require("fs");
const Recipe = require("../models/Recipe");

async function parseAndSeed() {
  await mongoose.connect("mongodb://localhost:27017/recipes");

  const data = JSON.parse(fs.readFileSync("recipeData.json", "utf-8"));
  const sanitized = data.map((item) => ({
    cuisine: item.cuisine,
    title: item.title,
    rating: isNaN(item.rating) ? null : item.rating,
    prep_time: isNaN(item.prep_time) ? null : item.prep_time,
    cook_time: isNaN(item.cook_time) ? null : item.cook_time,
    total_time: isNaN(item.total_time) ? null : item.total_time,
    description: item.description,
    nutrients: item.nutrients,
    serves: item.serves
  }));

  await Recipe.deleteMany({});
  await Recipe.insertMany(sanitized);
  console.log("Database seeded successfully.");
  process.exit();
}

parseAndSeed();
