const mongoose = require("mongoose");

async function main() {
  await mongoose.connect(
    "mongodb+srv://Learning:siaupRnZOWxYiMKv@codingforces.rkbh1mo.mongodb.net/Instagram",
  );
}

module.exports = main;
