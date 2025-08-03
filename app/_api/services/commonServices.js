const SchoolRepository = require('../repositories/schoolRepository')
const BaseRepository = require('../repositories/baseRepository')
const { Op } = require('sequelize')
const {
  School,
  User,
  VerificationToken,
  Circular,
  Class,
  Section,
  ClassSection,
  TimeTable,
  Gallery,
  Event,
  SchoolTicket
} = require('../../../models')
const UnprocessableEntityError = require('../../errors/unprocessableEntityError')
const NotFoundError = require('../../errors/notFoundError')
const BadRequestError = require('../../errors/badRequestError')
const schoolRepository = new SchoolRepository(School)


const classRepository = new BaseRepository(Class)
const sectionRepository = new BaseRepository(Section)
const classSectionRepository = new BaseRepository(ClassSection)



async function getClassAndSection(className, sectionName, schoolId) {
  const classDetails = await classRepository.findByCondition({
    name: className
  })
  const sectionDetails = await sectionRepository.findByCondition({
    name: sectionName
  })
  if(!classDetails || !sectionDetails){
    throw new NotFoundError(['Class or section does not exist.']);
  }
  else{
    const classAndSection = await classSectionRepository.findByCondition({
      classId: classDetails.id,
      sectionId: sectionDetails.id,
      schoolId: schoolId
    })
    if(!classAndSection){
      throw new NotFoundError(["Class and section does not exist in school."])
    }
    return classAndSection
  }
  
}

module.exports = {
  getClassAndSection:getClassAndSection
}
