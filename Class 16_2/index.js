const express = require("express");
const app = express();
const main = require("./database.js");
const User = require("./Models/users.js");

app.use(express.json());

app.get("/info", async (req, res) => {
  const ans = await User.find({});
  res.send(ans);
});

app.post("/info", async (req, res) => {
  //   const ans = new User(req.body);
  //   await ans.save();

  //2nd way
  //   await User.create(req.body);
  //   res.send("SUCCESSFULLY UPDATED");

  try {
    await User.create(req.body);
    res.send("SUCCESSFULLY UPDATED");
  } catch (err) {
    res.send(err);
  }
});

// app.delete("/info", async (req, res) => {
//   await User.deleteOne({ name: "Suyash" });
//   res.send("Deleted");
// });
app.delete("/info", async (req, res) => {
  await User.deleteOne({ name: "Suyash" });
  res.send("Deleted");
});

app.put("/info", async (req, res) => {
  //   const result = await User.updateOne({ name: "Suyash" }, { age: 100 });
  const result = await User.updateOne(
    { name: "Suyash" },
    { age: 100, city: "Delhi" },
  );
  res.send("Updated successfully");
});

main()
  .then(() => {
    console.log("Connected to DB");
    app.listen(3000, () => {
      console.log("Listening at port 3000");
    });
  })
  .catch((err) => console.log(err));
