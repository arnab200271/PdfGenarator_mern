const express = require('express')
const router = express.Router()
const studentcontroller = require("../controller/Studentcontroller")
router.post("/create/student",studentcontroller.createStudent)
router.get("/get/student",studentcontroller.getDetails)
router.get("/get/studentpdf/:id",studentcontroller.createStudentPdf)
router.delete("/delete/:id",studentcontroller.deleteStudent)
module.exports = router
