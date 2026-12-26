const mongoose = require("mongoose");
const User = require("./Models/users");
async function main() {
  //   await mongoose.connect(
  //     "mongodb+srv://Learning:siaupRnZOWxYiMKv@codingforces.rkbh1mo.mongodb.net/?appName=CodingForces",
  //   ); //cluster
  await mongoose.connect(
    "mongodb+srv://Learning:siaupRnZOWxYiMKv@codingforces.rkbh1mo.mongodb.net/Bookstore",
  ); //database creation

  //   Model create krna == collection create krna (Table create krna)
  //   Class create kri h

  const user1 = new User({
    name: "Anish",
    age: 20,
    city: "vikaspuri",
    gender: "Male",
  });
  await user1.save();

  //   we can also do in one step
  await User.create({ name: "Suyash", city: "Canada", age: 30 });

  await User.insertMany([{ name: "Dhruv", city: "Greenland" }, {}]);

  const ans = await User.find({});
  // console.log(ans);
}
module.exports = main;
