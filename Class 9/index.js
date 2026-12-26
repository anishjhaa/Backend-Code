// const express = require("express");
// const app = express();

// // CRUD: Create Read Update Delete

// app.use(express.json());
// const FoodMenu = [
//   { id: 1, food: "Chowmein", category: "Veg", price: 150 },
//   { id: 2, food: "Veg Fried Rice", category: "Veg", price: 180 },
//   { id: 3, food: "Paneer Butter Masala", category: "Veg", price: 250 },
//   { id: 4, food: "Veg Burger", category: "Veg", price: 120 },
//   { id: 5, food: "Masala Dosa", category: "Veg", price: 100 },
//   { id: 6, food: "Aloo Paratha", category: "Veg", price: 90 },
//   { id: 7, food: "Veg Pizza", category: "Veg", price: 300 },
//   { id: 8, food: "Pasta Alfredo", category: "Veg", price: 220 },
//   { id: 9, food: "Chicken Chowmein", category: "Non-Veg", price: 220 },
//   { id: 10, food: "Chicken Fried Rice", category: "Non-Veg", price: 240 },
//   { id: 11, food: "Butter Chicken", category: "Non-Veg", price: 320 },
//   { id: 12, food: "Chicken Burger", category: "Non-Veg", price: 180 },
//   { id: 13, food: "Egg Roll", category: "Non-Veg", price: 80 },
//   { id: 14, food: "Fish Curry", category: "Non-Veg", price: 280 },
//   { id: 15, food: "Mutton Biryani", category: "Non-Veg", price: 350 },
//   { id: 16, food: "Chicken Pizza", category: "Non-Veg", price: 350 },
// ];

// const AddToCart = [];

// app.get("/food", (req, res) => {
//   //   res.send(FoodMenu);
//   res.status(200).send(FoodMenu);
// });

// app.post("/admin", (req, res) => {
//   // Add item into food menu
//   //Authentication krna pdega ki yeh admin hi hai
//   //dummy code
//   const token = "ABCDE";
//   const Access = token === "ABCDE" ? 1 : 0;
//   if (Access) {
//     FoodMenu.push(req.body);
//     // res.send("Item added successfully");
//     res.status(201).send("Item added successfully");
//   } else {
//     // res.send("Items can't be added");
//     res.status(201).send("Items can't be added");
//   }
// });

// app.delete("/admin/:id", (req, res) => {
//   const token = "ABCDE";
//   const Access = token === "ABCDE" ? 1 : 0;
//   if (Access) {
//     const id = parseInt(req.params.id);
//     const index = FoodMenu.findIndex((item) => item.id == id);
//     if (index == -1) {
//       res.send("Item doesn't exit");
//     } else {
//       FoodMenu.splice(index, 1);
//       res.send("Successfully Deleted");
//     }
//   } else {
//     res.status(403).send("Access denied");
//   }
// });

// app.patch("/admin", (req, res) => {
//   const token = "ABCDE";
//   const Access = token === "ABCDE" ? 1 : 0;
//   if (Access) {
//     const id = req.body.id;
//     const fooddata = FoodMenu.find((item) => item.id === id);
//     if (fooddata) {
//       if (req.body.food) fooddata.food = req.body.food;
//       if (req.body.category) fooddata.category = req.body.category;
//       if (req.body.price) fooddata.price = req.body.price;
//       res.send("Successfully updated");
//     } else {
//       res.send("Item not exist");
//     }
//   } else {
//     res.send("Acess denied");
//   }
// });

// app.listen(3000, () => {
//   console.log("Listening at port 3000");
// });
// const expre

const express = require("express");
const app = express();
const { Auth } = require("./middleware/auth");

// CRUD: Create Read update Delete

// Database: array

app.use(express.json());

const FoodMenu = [
  { id: 1, food: "Chowmein", category: "veg", price: 500 },
  { id: 2, food: "Butter Naan", category: "veg", price: 100 },
  { id: 3, food: "Chicken", category: "non-veg", price: 1000 },
  { id: 4, food: "Mutton", category: "non-veg", price: 1500 },
  { id: 5, food: "Momo", category: "veg", price: 300 },
  { id: 6, food: "Chai", category: "veg", price: 50 },
  { id: 7, food: "Rajma", category: "veg", price: 300 },
  { id: 8, food: "Roti", category: "veg", price: 20 },
  { id: 9, food: "Lolipop", category: "non-veg", price: 700 },
  { id: 10, food: "Kebab", category: "non-veg", price: 400 },
  { id: 11, food: "paneer", category: "veg", price: 800 },
  { id: 12, food: "Egg Curry", category: "non-veg", price: 300 },
  { id: 13, food: "salad", category: "veg", price: 100 },
  { id: 14, food: "shourma", category: "veg", price: 300 },
  { id: 15, food: "Butter Chicken", category: "non-veg", price: 900 },
  { id: 16, food: "Mushroom", category: "veg", price: 700 },
];

const AddToCart = [];
// user ka jo bhi food add hga, wo idhr jaayega

app.get("/food", (req, res) => {
  res.status(200).send(FoodMenu);
});

// Authenticate admin here
// app.use("/admin",Auth)

app.post("/admin", Auth, (req, res) => {
  FoodMenu.push(req.body);
  res.status(201).send("Item Added Succesfully");
});

app.delete("/admin/:id", Auth, (req, res) => {
  const id = parseInt(req.params.id);

  const index = FoodMenu.findIndex((item) => item.id === id);

  if (index === -1) {
    res.send("Item Doesn't Exist");
  } else {
    FoodMenu.splice(index, 1);
    res.send("Succesfully Deleted");
  }
});

app.patch("/admin", Auth, (req, res) => {
  const id = req.body.id;

  const fooddata = FoodMenu.find((item) => item.id === id);

  if (fooddata) {
    if (req.body.food) fooddata.food = req.body.food;
    if (req.body.category) fooddata.category = req.body.category;
    if (req.body.price) fooddata.price = req.body.price;

    res.send("Successfully Updated");
  } else {
    res.send("Item not exist");
  }
});

// localhost:3000/admin

app.listen(3000, () => {
  console.log("Listening at port 3000");
});
