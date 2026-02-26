const Studentmodel = require("../model/studentschema");
const { StudentValidationschema } = require("../utils/joivalidation");
const genaratePdf = require("../utils/Pdfgenarate");
const studentTemplate = require("../utils/Tameplatepdf");
class studentcontroller {
  async createStudent(req, res) {
    try {
      const stddata = {
        name: req.body.name,
        semister: req.body.semister,
        univercity: req.body.univercity,
        subject: req.body.subject,
        address: req.body.address,
        post: req.body.post,
        phone: req.body.phone,
        police: req.body.police,
        aadharnumber: req.body.aadharnumber,
        gurdianname: req.body.gurdianname,
        email: req.body.email,
      };
      const { error, value } = StudentValidationschema.validate(stddata);
      if (error) {
        console.log(error);
        return res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
      } else {
        const data = new Studentmodel(value);
        await data.save();
        return res.status(200).json({
          success: true,
          message: "student created successfully",
          data: data,
        });
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "oops some error ocuard",
      });
    }
  }
  async getDetails(req, res) {
    try {
      const data = await Studentmodel.find();
      return res.status(201).json({
        success: true,
        data: data,
        message: "Data get successfully",
      });
    } catch (error) {
      console.log(error);
    }
  }
  async createStudentPdf(req, res) {
    try {
      const { id } = req.params;
      //const { type } = req.query;
      const student = await Studentmodel.findById(id);

      if (!student) {
        return res.status(404).json({
          success: false,
          message: "Student not found",
        });
      }

      const html = studentTemplate(student.toObject());
      // if (type === "preview") {
      //   res.setHeader("Content-Disposition", "inline; filename=student.pdf");
      // } else {
      //   res.setHeader(
      //     "Content-Disposition",
      //     "attachment; filename=student.pdf",
      //   );
      // }

      await genaratePdf(html, res);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async deleteStudent(req, res) {
    try {
      const  {id } = req.params
      const data =await Studentmodel.findByIdAndDelete(id);
      return res.status(200).json({
        success: true,
        message: "student delete successfully",
      });
    } catch (error) {
      console.log(error);
    }
  }
}
module.exports = new studentcontroller();
