const Recipe = require("../models/Recipe");

exports.getRecipes = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const total = await Recipe.countDocuments();
  const recipes = await Recipe.find()
    .sort({ rating: -1 })
    .skip(skip)
    .limit(limit);

  res.json({ page, limit, total, data: recipes });
};

exports.searchRecipes = async (req, res) => {
  const query = {};
  const operators = {
    ">=": "$gte",
    "<=": "$lte",
    ">": "$gt",
    "<": "$lt",
    "=": "$eq"
  };

  // Helper for comparison parsing
  const parseComparison = (val) => {
    const match = val.match(/(<=|>=|<|>|=)(\d+)/);
    if (match) return { op: operators[match[1]], value: parseInt(match[2]) };
    return null;
  };

  if (req.query.title)
    query.title = { $regex: req.query.title, $options: "i" };

  if (req.query.cuisine) query.cuisine = req.query.cuisine;

  if (req.query.rating) {
    const { op, value } = parseComparison(req.query.rating);
    if (op) query.rating = { [op]: value };
  }

  if (req.query.total_time) {
    const { op, value } = parseComparison(req.query.total_time);
    if (op) query.total_time = { [op]: value };
  }

  if (req.query.calories) {
    const { op, value } = parseComparison(req.query.calories);
    if (op)
      query["nutrients.calories"] = {
        $regex: new RegExp(`\\b${value}\\b`)
      };
  }

  const results = await Recipe.find(query).sort({ rating: -1 });
  res.json({ data: results });
};
