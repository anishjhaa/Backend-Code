const mongoose = require("mongoose");
const { Schema } = mongoose;
async function main() {
  //   await mongoose.connect(
  //     "mongodb+srv://Learning:siaupRnZOWxYiMKv@codingforces.rkbh1mo.mongodb.net/?appName=CodingForces",
  //   ); //cluster
  await mongoose.connect(
    "mongodb+srv://Learning:siaupRnZOWxYiMKv@codingforces.rkbh1mo.mongodb.net/Bookstore",
  ); //database creation

  const userSchema = new Schema({
    name: String,
    age: Number,
    city: String,
    gender: String,
  });

  //   Model create krna == collection create krna (Table create krna)
  //   Class create kri h
  const User = mongoose.model("user", userSchema);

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
  console.log(ans);

  const result = await User.find({ name: "Dhruv" });
  console.log(result);
}
main()
  .then(() => {
    console.log("Connected to database");
  })
  .catch((err) => {
    console.log(err);
  });
