require("dotenv").config();
const cors = require('cors')
const express = require("express");
const Databaseconection = require("./app/config/mongoose");
const app = express();
Databaseconection();
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:false}))
 const studentRouter = require("./app/router/studentrouter")
 app.use("/api/v1",studentRouter)
const PORT = 8099;
app.listen(PORT, () => {
  console.log("server running on", PORT);
});
