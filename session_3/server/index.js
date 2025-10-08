const express = require("express");
const app = express();
const port = 3000;
const fs = require("fs");
const path = require("path");
const cors = require("cors");

app.use(cors());
app.use(express.json());

const recipesFilePath = path.join(__dirname, "recipes.json");

app.get("/", (req, res) => {
  res.send("Homepage");
});

app.get("/recipes", (req, res) => {
  fs.readFile(recipesFilePath, "utf-8", (err, data) => {
    const recipes = JSON.parse(data);
    res.json(recipes);
  });
});

app.get("/cuisine-data", (req, res) => {
  fs.readFile(recipesFilePath, "utf-8", (err, data) => {
    const recipes = JSON.parse(data);
    const occurances = recipes.reduce((accumulator, recipe) => {
      const currentCuisine = recipe.cuisine;
      if(accumulator[currentCuisine]){ 
          accumulator[currentCuisine] += 1; 
      } 
      else { 
          accumulator[currentCuisine] = 1; 
      }  
      return accumulator; 
    }, {})
    console.log(occurances);
    res.json(occurances);
  });
});

app.post("/recipes", (req, res) => {
  const newRecipe = req.body;
  fs.readFile(recipesFilePath, "utf8", (err, data) => {
    const recipes = JSON.parse(data); // Parse the existing JSON array
    recipes.push(newRecipe); // Add the new object to the array
    console.log(recipes);
    // Write the updated array back to the file
    fs.writeFile(recipesFilePath, JSON.stringify(recipes), () => {});
  });
  res.send("Recipe added, storing your favourite dishes");
});

app.listen(port, () => {
  console.log("Server is running on http://localhost:3000 ", port);
});
