const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const Studentreg = new Schema({
  name: {
    type: String,
    required: true,
  },
  semister: {
    type: String,
    required: true,
  },
  univercity: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  post: {
    type: String,
    required: true,
  },
  police: {
    type: String,
    required: true,
  },
  aadharnumber: {
    type: String,
    required: true,
  },
  gurdianname: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
});

const Studentregform = mongoose.model("collageform",Studentreg)
module.exports = Studentregform
