// const mongoose = require("mongoose");
// const { Schema } = mongoose;

// const userSchema = new Schema({
//   firstName: {
//     type: String,
//   },
//   lastName: {
//     type: String,
//   },
//   age: {
//     type: Number,
//   },
//   gender: {
//     type: String,
//   },
//   emailId: {
//     type: String,
//   },
//   password: {
//     type: String,
//   },
// });

// const User = mongoose.model("user", userSchema);

// module.exports = User;
const mongoose = require("mongoose");
const { Schema } = mongoose;

// sbko post request m krna h test
const userSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 20,
    },
    lastName: {
      type: String,
    },
    age: {
      type: Number,
      min: 14,
      max: 70,
      required: true,
    },
    gender: {
      type: String,
      // enum: ["male","female","others"]   //iske alawa koi or ni daal skta
      validate(value) {
        if (!["male", "female", "others"].includes(value))
          throw new Error("Invalid Gender");
      },
    },
    emailId: {
      type: String,
      required: true,
      unique: true,
      trim: true, //space k liye
      lowercase: true, //small m hona chahiye
      immutable: true, //email change ni ho skta
    },
    password: {
      type: String,
    },
    photo: {
      type: String,
      default: "This is the default photo",
    },
  },
  { timestamps: true }, //isko activate krne se creacted and update time add ho jata h DB m
);

const User = mongoose.model("user", userSchema);

module.exports = User;
