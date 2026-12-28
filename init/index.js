require("dotenv").config();
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const dbUrl = process.env.ATLAS_URL;

main()
  .then(() => {
    console.log("Connected to MongoDB!");
  })
  .catch((err) => console.log(err));

async function main() {
  mongoose.connect(dbUrl);
}

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "6b325406756aabf0b207ce71",
    geometry: obj.geometry || {
      type: "Point",
      coordinates: [77.209, 28.6139], // Default [lng, lat] (Delhi)
    },
  }));
  await Listing.insertMany(initData.data);
  console.log("Database initialized with sample data!");
};

initDB();