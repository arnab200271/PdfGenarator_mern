const Joi = require("joi");
const StudentValidationschema = Joi.object({
  name: Joi.string().min(4).max(15).required(),
  semister: Joi.string().required(),
  univercity: Joi.string().required(),
  subject: Joi.string().required(),
  address: Joi.string().required(),
  post: Joi.string().required(),
  police: Joi.string().required(),
  aadharnumber: Joi.string().required(),
  gurdianname: Joi.string().required(),
  phone: Joi.string().required(),
  email: Joi.string().email({
    tlds: { allow: ["in", "com", "io", "in"] },
  }),
});
module.exports = { StudentValidationschema };
