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
  // res.send(BookStore);

  // console.log(req.query);
  const Book = BookStore.filter((info) => info.author === req.query.author);
  res.send(Book);
});

app.get("/book/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const Book = BookStore.find((info) => info.id == id);
  res.send(Book);
});

app.post("/book", (req, res) => {
  console.log(req.body);
  BookStore.push(req.body);
  res.send("Data saved succesfully");
});

app.patch("/book", (req, res) => {
  // console.log(req.body);
  // const Book = BookStore.find((info) => info.id === req.body.id);
  // Book.author = req.body.author;
  // res.send("Patch updated");
  console.log(req.body);
  const Book = BookStore.find((info) => info.id === req.body.id);
  if (req.body.author) Book.author = req.body.author;
  if (req.body.name) Book.name = req.body.name;
  res.send("Patch updated");
});

app.put("/book", (req, res) => {
  const Book = BookStore.find((info) => info.id === req.body.id);
  Book.author = req.body.author;
  Book.name = req.body.name;
  res.send("Changes done");
});

app.delete("/book/:id", (req, res) => {
  const id = parseInt(req.params.id); //id string k form m aata h isko type change krna pdega
  const index = BookStore.findIndex((info) => info.id === id);
  // console.log(index);
  BookStore.splice(index, 1);
  res.send("Deleted successfully");
});

app.listen(4000, () => {
  console.log("Listening at Port 4000");
});
