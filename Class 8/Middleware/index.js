const express = require("express");
const app = express();

// app.use("/user", (req, res) => {
//   res.send("Hello world");
// });
// app.use(
//   "/user",
//   (req, res) => {
//     console.log("First");
//     res.send("Hello world");
//   },
//   (req, res) => {
//     console.log("Second");
//     res.send("Hello I am second");
//   },
// );

// route handler
// app.use(
//   "/user",
//   (req, res, next) => {
//     console.log("First");
//     res.send("Hello world");
//     next();
//     console.log("Sixth");
//   },
//   (req, res) => {
//     console.log("Second");
//     // res.send("Hello I am second"); mai do response ek saath ni bhej skta
//   },
// );
// we can also wrap all route handler in one Array.
// app.use(route, RH RH,[RH,RH])
// app.use("/user", [
//   (req, res, next) => {
//     console.log("First");
//     res.send("Hello world");
//     next();
//     console.log("Sixth");
//   },
//   (req, res) => {
//     console.log("Second");
//     // res.send("Hello I am second"); mai do response ek saath ni bhej skta
//   },
// ]);

// MIDDLEWARE
app.use("/user", (req, res, next) => {
  console.log("First");
  next();
});

app.use("/user", (req, res, next) => {
  console.log("Second");
  next();
  // res.send("Hello I am second"); mai do response ek saath ni bhej skta
});

app.use("/user", (req, res) => {
  console.log("Third");
  res.send("sent");
});

app.listen(3000, () => {
  console.log("Listening at Port number 3000");
});
