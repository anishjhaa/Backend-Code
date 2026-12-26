// const express = require("express");
// const app = express();
// app.listen(4000, () => {
//   console.log("Listening at port 4000");
// });

// const express = require("express");
// const app = express();
// app.use((req, res) => {
//   //   res.send("Hello Coder");
//   //   res.send({ name: "Anish", "age": 24 });
//   res.send({ name: "Anish", age: 24, money: 8767 }); //server needs to be restart to see the changes
// });
// app.listen(4000, () => {
//   console.log("Listening at port 4000");
// });

// so we need to install nodemon so that we don't need to restart the server.
// const express = require("express");
// const app = express();
// app.use("/", (req, res) => {
//   res.send({ name: "Anish", age: 24, money: 8767 });
// });
// app.use("/about", (req, res) => {
//   res.send("This is about Pages");
// });
// app.use("/detail", (req, res) => {
//   res.send("This is Detail Pages");
// });
// app.listen(4000, () => {
//   console.log("Listening at port 4000");
// });

// detail
// detail/home
// contact

const express = require("express");
const app = express();

app.use("/about", (req, res) => {
  res.send("This is about Pages");
});
// app.use("/abou?t", (req, res) => { //optional u
//   res.send("This is about Pages");
// });
// app.use("/abou+t", (req, res) => { //multiple times u
//   res.send("This is about Pages");
// });
// app.use("/abou*t", (req, res) => { //u and t k beech kuch bhi ho skta h any char
//   res.send("This is about Pages");
// });
// app.use("/about/:id", (req, res) => {
// console.log(req.params);
//   res.send("This is about Pages");
// });
// app.use("/about/:id/:user", (req, res) => {
// console.log(req.params);
//   res.send("This is about Pages");
// });
app.use("/detail", (req, res) => {
  res.send("This is Detail Pages");
});
app.use("/", (req, res) => {
  res.send({ name: "Anish", age: 24, money: 8767 });
});
app.listen(4000, () => {
  console.log("Listening at port 4000");
});
