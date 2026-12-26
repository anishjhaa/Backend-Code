// const express = require("express");
// const app = express();

// const BookStore = [
//   { id: 1, name: "Harry Potter", author: "Devflux" },
//   { id: 2, name: "Friends", author: "Anish" },
//   { id: 21, name: "CLOY", author: "Kim" },
//   { id: 22, name: "ALBL", author: "Usagi" },
// ];

// app.get("/book", (req, res) => {
//   res.send(BookStore);
// });

// app.get("/book/:id", (req, res) => {
//   //   console.log(req.params);
//   //   console.log(typeof req.params.id);
//   const id = parseInt(req.params.id);
//   const Book = BookStore.find((info) => info.id == id);
//   res.send(Book);
// });

// app.listen(4000, () => {
//   console.log("Listening at Port 4000");
// });
const express = require("express");
const app = express();

const BookStore = [
  { id: 1, name: "Harry Potter", author: "Devflux" },
  { id: 2, name: "Friends", author: "Anish" },
  { id: 21, name: "CLOY", author: "Kim" },
  { id: 22, name: "ALBL", author: "Usagi" },
];

app.use(express.json());

app.get("/book", (req, res) => {
  res.send(BookStore);
});

app.get("/book/:id", (req, res) => {
  //   console.log(req.params);
  //   console.log(typeof req.params.id);
  const id = parseInt(req.params.id);
  const Book = BookStore.find((info) => info.id == id);
  res.send(Book);
});

app.post("/book", (req, res) => {
  console.log(req.body);
  BookStore.push(req.body);
  res.send("Data saved succesfully");
});

app.listen(4000, () => {
  console.log("Listening at Port 4000");
});
