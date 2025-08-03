const TestRepository = require('../repositories/testRepository');
const SchoolRepository = require('../repositories/schoolRepository')
const UserRepository = require('../repositories/userRepository')


const { getClassAndSection } = require('./commonServices')
const { Test, School, User } = require('../../../models');
const schoolRepository = new SchoolRepository(School)
const userRepository = new UserRepository(User)
const UnprocessableEntityError = require('../../errors/unprocessableEntityError')
const NotFoundError = require('../../errors/notFoundError')
const UnauthorizedError = require('../../errors/unauthorizedError')
const BadRequestError = require('../../errors/badRequestError')


const testRepository = new TestRepository(Test);

module.exports = {
  getAllTests: async (authUser, testFilters) => {
    const schoolId = authUser.schoolId
    let classSection;
    if (testFilters.class && testFilters.section) {
      classSection = await getClassAndSection(testFilters.class, testFilters.section, authUser.schoolId)
    }
    if (classSection) {
      testFilters.classSectionId = classSection.id
    }
    testFilters.schoolId = schoolId;
    return await testRepository.getAllTests(testFilters)
  },
  createTest: async (authUser, testDetails) => {
    let classSection;
    if (testDetails.class && testDetails.section) {
      classSection = await getClassAndSection(testDetails.class, testDetails.section, authUser.schoolId)
    }
    testDetails.schoolId = authUser.schoolId;
    testDetails.classSectionId = classSection ? classSection.id : null;
    return await testRepository.create(testDetails)
  },

  addTestMarks: async (authUser, testUuid, marksDetails) => {
    const testDetails = await testRepository.findById(testUuid);
    if (!testDetails) {
      throw new NotFoundError("No test found with this ID")
    } else if (testDetails.schoolId !== authUser.schoolId) {
      throw new Una
    }
    const userDetails = await userRepository.findById(marksDetails.studentId)
    if (!userDetails ) {
      throw new NotFoundError("No student found with this id")
    }
    else if(userDetails && userDetails.roleId !== 1){
      throw new UnauthorizedError("Not a valid student Id")
    } else {
      marksDetails.marks.forEach(mark => {
        mark.userId = userDetails.id
        mark.testId = testDetails.id
      });
      const marks = await testRepository.addTestMarks(marksDetails);
      return marks.map(mark => mark.dataValues)
    }

  },
  getTestMarks: async (authUser, testUuid, markFilters) => {
    const testDetails = await testRepository.findById(testUuid);
    if (!testDetails) {
      throw new NotFoundError("No test found with this ID")
    } else if (testDetails.schoolId !== authUser.schoolId) {
      throw new Una
    }
    const userDetails = await userRepository.findById(markFilters.studentId)
    if (!userDetails ) {
      throw new NotFoundError("No student found with this id")
    }
    else if(userDetails && userDetails.roleId !== 1){
      throw new UnauthorizedError("Not a valid student Id")
    } else {
      markFilters.userId=userDetails.id;
      markFilters.testId=testDetails.id;
      const marks = await testRepository.getTestMarks(markFilters);
      return marks;
    }

  },
}
