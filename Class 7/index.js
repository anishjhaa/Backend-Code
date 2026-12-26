// const express = require("express");
// const app = express();

// // app.use("/user", () => {
// //   res.send("Hello");
// // });
// app.get("/user", (req, res) => {
//   //   res.send("Hello");
//   //   console.log(req);  front end se bahut data aata h iske pass
//   res.send({ name: "Anish" });
// });

// // app.post("/user", (req, res) => {
// //   res.send("Data saved successfully");
// // });

// // postman se data print krwa rhe h
// app.post("/user", (req, res) => {
//   //   console.log(req);
//   console.log(req.body); // undefined show ho rha h because humhe data ko parsing krna hota h phle
//   res.send("Data saved successfully");
// });

// app.listen(4000, () => {
//   console.log("Listening at Port 4000");
// });

// // jab server pr hum data bhejte h or chahte h ki server uss data ko store kr le toh uske liye hum frontend m kuch aisa code likhte h

// /***
// const response = await fetch("https://api.example.com/data", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json",
//   },
//   body: JSON.stringify({ name: "John", age: "30" }),
// });
// ***/

const express = require("express");
const app = express();

app.use(express.json()); //parsing (called as middleware : json format data => JS Object)
app.get("/user", (req, res) => {
  res.send({ name: "Anish" });
});

app.post("/user", (req, res) => {
  //   console.log(req);
  //   console.log(req.body);
  //   console.log(req.body.age);
  console.log(typeof req.body.age);
  res.send("Data saved successfully");
});

app.listen(4000, () => {
  console.log("Listening at Port 4000");
});
