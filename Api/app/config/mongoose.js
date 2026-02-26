require("dotenv").config();
const mongoose = require("mongoose");
const MONGODB = process.env.MONGODB_URL;
const Databaseconection = async () => {
  try {
    const connect = await mongoose.connect(MONGODB);
    if (connect) {
      console.log("database connect");
    } else {
      console.log("database Not connect check problem");
    }
  } catch (error) {
    console.log(error);
  }
};
module.exports =  Databaseconection
