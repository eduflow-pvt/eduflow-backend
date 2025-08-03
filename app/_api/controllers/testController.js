const testServices = require("../services/testServices");
const { commonTransformer } = require('../../transformers/commonTransformer')
module.exports = {
  getAllTests: async (req, res,next) => {

    try {
      const tests = await testServices.getAllTests(req.user,req.query);
      if (tests) {
        return res.success({ code: 200, message: 'List of all tests', data: commonTransformer(tests) });
      }
    }
    catch (err) {
      next(err);
    }
  },
  createTest: async (req, res,next) => {
    try {
      const test = await testServices.createTest(req.user, req.body);
      if (test) {
        return res.success({ code: 201, message: 'Test created successfully', data: commonTransformer(test) });
      }
    }
    catch (err) {
      next(err);
    }
  },

  addTestMarks: async (req, res,next) => {
    try {
      const marks=await testServices.addTestMarks(req.user,req.params.uuid,req.body);
      if(marks){
        return res.success({ code: 201, message: 'Marks added successfully.', data: commonTransformer(marks) });
      }
    }
    catch (err) {
      next(err);
    }
  },

  getTestMarks: async (req, res,next) => {
    try {
      const marks=await testServices.getTestMarks(req.user,req.params.uuid,req.query);
      if(marks){
        return res.success({ code: 200, message: 'Marks list for students', data: commonTransformer(marks) });
      }
    }
    catch (err) {
      next(err);
    }
  },

}
