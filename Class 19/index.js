const express = require("express");
const app = express();
const main = require("./database");
const User = require("./Models/users");
const validateUser = require("./utils/validateUser");
const bcrypt = require("bcrypt");

app.use(express.json());

app.post("/register", async (req, res) => {
  try {
    validateUser(req.body);
    // database m register krne se phle password k hash m convert kr diya jaye
    req.body.password = await bcrypt.hash(req.body.password, 10);
    await User.create(req.body);
    res.send("User Registered Successfully");
  } catch (err) {
    res.send("Error " + err.message);
  }
});

app.post("/login", async (req, res) => {
  try {
    // phle validate krna uske creds
    const people = await User.findById(req.body._id);
    if (!(req.body.emailId === people.emailId))
      throw new Error("Invalid creds");
    const isAllowed = await bcrypt.compare(req.body.password, people.password);
    if (!isAllowed) throw new Error("Invalid creds");

    res.send("Login Successfully");
  } catch (error) {
    res.send("Error " + error.message);
  }
});

app.get("/info", async (req, res) => {
  try {
    const result = await User.find();
    res.send(result);
  } catch (err) {
    res.send("Error" + err.message);
  }
});

app.get("/user/:id", async (req, res) => {
  try {
    const result = await User.findById(req.params.id);
    res.send(result);
  } catch (err) {
    res.send("Error" + err.message);
  }
});

app.delete("/user/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.send("Deleted Succesfully");
  } catch (err) {
    res.send("Error" + err.message);
  }
});

// {
//     "_id":"67ec0a8bffe09233dc9c93fc",
//     "age": 12,
//     "emailId": "mohan@gmail.com"
// }

app.patch("/user", async (req, res) => {
  try {
    const { _id, ...update } = req.body;
    //aankh bnd kr k update mt kr dena jo validator lga rkhe h unhe bhi check krna kyuki create krne tym m validator run hote h but update k tym ni hote isslie mention krna hota h third option
    await User.findByIdAndUpdate(_id, update, { runValidators: true });
    res.send("Update Succesfully");
  } catch (err) {
    res.send("Error " + err.message);
  }
});

main()
  .then(async () => {
    console.log("Connected to DB");
    app.listen(3000, () => {
      console.log("Listening at port 3000");
    });
  })
  .catch((err) => console.log(err));
