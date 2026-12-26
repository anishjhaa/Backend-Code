const http = require("http");
const server = http.createServer((req, res) => {
  //   console.log("Hello world");
  //   res.end("Hello");
  if (req.url === "/") {
    res.end("Hello ");
  } else if (req.url === "/contact") {
    res.end("This is contact Page");
  } else {
    res.end("Page Not Found");
  }
});
server.listen(4000, () => {
  console.log("I am Listening at port number 4000");
});
