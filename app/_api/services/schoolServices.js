const SchoolRepository = require('../repositories/schoolRepository')
const CircularRepository = require('../repositories/circularRepository')
const BaseRepository = require('../repositories/baseRepository')
const EresourceRepository=require('../repositories/eResourceRepository')
const UserRepository = require('../repositories/userRepository')
const { Op } = require('sequelize')
const chalk = require('chalk')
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
  SchoolTicket,
  Eresource
} = require('../../../models')
const { secureToken } = require('../../utilities/helpers.util')
const { sendSignUpMailToAdmin } = require('../../_services/mail/sendMail')
const { v4: uuidv4 } = require('uuid')
const UnprocessableEntityError = require('../../errors/unprocessableEntityError')
const NotFoundError = require('../../errors/notFoundError')
const BadRequestError = require('../../errors/badRequestError')



const schoolRepository = new SchoolRepository(School)
const schoolTicketRepository = new BaseRepository(SchoolTicket)

const userRepository = new UserRepository(User)
const circularRepository = new CircularRepository(Circular)
const classRepository = new BaseRepository(Class)
const sectionRepository = new BaseRepository(Section)
const classSectionRepository = new BaseRepository(ClassSection)
const timeTableRepository = new BaseRepository(TimeTable)
const galleryRepository = new BaseRepository(Gallery)
const eventRepository = new BaseRepository(Event)
const eResourceRepository= new EresourceRepository(Eresource);

function generateSchoolCode(name) {
  let abbrev = name
    .split(' ')
    .map(item => item[0].toUpperCase())
    .join('')
  abbrev += Math.floor(1000 + Math.random() * 9000)
  return abbrev
}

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

module.exports = {
  getAllSchools: async (req, res) => {
    return await schoolRepository.findAll()
  },
  getSchoolById: async (req, res) => {
    const uuid = req.params.uuid
    return await schoolRepository.findById(uuid)
  },
  createSchool: async schoolDetails => {
    schoolDetails.schoolCode = generateSchoolCode(schoolDetails.name)
    //first check if school already exists
    const condition = {
      [Op.or]: [
        { mobile: schoolDetails.mobile },
        { email: schoolDetails.email }
      ]
    }

    //   { mobile: req.body.mobile, email: req.body.email }
    const isAlreadyExixsts = await schoolRepository.findByCondition(condition)
    if (isAlreadyExixsts) {
      throw new UnprocessableEntityError([
        'Mobile number or Email already exists'
      ])
    }
    const school = await schoolRepository.create(schoolDetails)
    //school is created now create Admin for the school
    const schoolAdmin = {
      name: school.name + ' Admin',
      email: school.email,
      schoolId: school.id,
      mobile: school.mobile,
      roleId: 3
    }

    const admin = await userRepository.create(schoolAdmin)
    //verification token save for the admin
    const verificationToken = {
      userId: admin.id,
      token: secureToken()
    }
    const token = await VerificationToken.create(verificationToken)
    await sendSignUpMailToAdmin(admin, token.token)
    if (token) {
      return school
    } else {
      throw new Error('Can not create school.')
    }
  },
  updateSchoolById: async (data, schoolId) => {
    return await schoolRepository.update(data, schoolId)
  },
  getSchooolBySchoolCode: async schoolCode => {
    let condition = { schoolCode }
    return await schoolRepository.findByCondition(condition)
  },
  addCircular: async (data, schoolUuid, schoolId) => {
    const schoolDetails = await schoolRepository.findByCondition({
      uuid: schoolUuid
    })
    if (!schoolDetails) {
      throw new NotFoundError(['No school found with this id'])
    }
    const circularData = { ...data, schoolId: schoolId }
    return await circularRepository.create(circularData)
  },
  updateCircular: async (data, schoolUuid, circularUuid, schoolId) => {
    const schoolDetails = await schoolRepository.findByCondition({
      uuid: schoolUuid
    })
    if (!schoolDetails) {
      throw new NotFoundError(['No school found with this id'])
    }
    const circularDetails = await circularRepository.findByCondition({
      uuid: circularUuid
    })
    if (!circularDetails) {
      throw new NotFoundError(['No circular found with this id'])
    }

    const circularData = { ...data, schoolId: schoolId }
    return await circularRepository.update(circularData, circularUuid)
  },


  deleteCircular: async (data, schoolUuid, circularUuid, schoolId) => {
    const schoolDetails = await schoolRepository.findByCondition({
      uuid: schoolUuid
    })
    if (!schoolDetails) {
      throw new NotFoundError(['No school found with this id'])
    }
    const circularDetails = await circularRepository.findByCondition({
      uuid: circularUuid
    })
    if (!circularDetails) {
      throw new NotFoundError(['No circular found with this id'])
    }
    return await circularRepository.delete(circularUuid)
  },


  getCirculars: async schoolUuid => {
    const schoolDetails = await schoolRepository.findById(schoolUuid)
    if (!schoolDetails) {
      throw new NotFoundError(['No school found with this id'])
    }

    return await circularRepository.findAllByCondition({
      schoolId: schoolDetails.id
    })
  },
  getAllClasses: async schoolUuid => {
    const schoolDetails = await schoolRepository.findById(schoolUuid)
    if (!schoolDetails) {
      throw new NotFoundError(['No school found with this id'])
    }
    return await schoolRepository.getAllClasses(schoolDetails.id)
  },
  createClass: async (adminDetails, classInfo) => {
    //first find the schoolId
    const schoolId = adminDetails.schoolId
    const classDetails = await classRepository.findByCondition({
      name: classInfo.class
    })
    const sectionDetails = await sectionRepository.findByCondition({
      name: classInfo.section
    })

    const newClass = {
      schoolId: schoolId,
      classId: classDetails.id,
      sectionId: sectionDetails.id
    }
    const classAndSection = await classSectionRepository.findByCondition(
      newClass
    )
    if (classAndSection) {
      throw new UnprocessableEntityError(['Class and section already exists'])
    }
    return await classSectionRepository.create(newClass)
  },

  createTimeTable: async (adminDetails, timeTableInfo) => {
    //first find the schoolId
    const schoolId = adminDetails.schoolId
    //find the classId sectionId by name
    // const classDetails = await classRepository.findByCondition({
    //     name: timeTableInfo.class
    // })
    // const sectionDetails = await sectionRepository.findByCondition({
    //     name: timeTableInfo.section
    // })
    // //find classSection from class and section and schoolId
    // const classAndSection = await classSectionRepository.findByCondition({
    //     classId: classDetails.id,
    //     sectionId: sectionDetails.id,
    //     schoolId: schoolId
    // })
    const classAndSection = await getClassAndSection(
      timeTableInfo.class,
      timeTableInfo.section,
      schoolId
    )
    if (!classAndSection) {
      throw new NotFoundError(['Class and section does not exit in the school'])
    }
    const newTimeTable = {
      schoolId: schoolId,
      classSectionId: classAndSection.id,
      startTime: timeTableInfo.startTime,
      endTime: timeTableInfo.endTime,
      period: timeTableInfo.period,
      day: timeTableInfo.day,
      subject: timeTableInfo.subject
    }

    return await timeTableRepository.create(newTimeTable)
  },
  getTimeTable: async (adminDetails, timeTableInfo) => {
    //first find the schoolId
    const schoolId = adminDetails.schoolId
    //find the classId sectionId by name
    // const classDetails = await classRepository.findByCondition({
    //     name: timeTableInfo.class
    // })
    // const sectionDetails = await sectionRepository.findByCondition({
    //     name: timeTableInfo.section
    // })
    // //find classSection from class and section and schoolId
    // const classAndSection = await classSectionRepository.findByCondition({
    //     classId: classDetails.id,
    //     sectionId: sectionDetails.id,
    //     schoolId: schoolId
    // })
    const classAndSection = await getClassAndSection(
      timeTableInfo.class,
      timeTableInfo.section,
      schoolId
    )
    if (!classAndSection) {
      throw new NotFoundError(['Class and section does not exit in the school'])
    }
    return await timeTableRepository.findAllByCondition({
      classSectionId: classAndSection.id,
      schoolId: schoolId,
      day: timeTableInfo.day
    })
  },
  uploadGalleryImages: async (adminDetails, imageUrls) => {
    //find the school id
    const schoolId = adminDetails.schoolId
    //upload images to the school
    const galleryImages = []
    if (imageUrls.length) {
      imageUrls.forEach((url, index) => {
        galleryImages.push({
          url: url,
          schoolId: schoolId
        })
      })
    }

    const images = await schoolRepository.uploadGalleryImages(galleryImages)
    return images.map(img => img.dataValues)
  },
  getGalleryImages: async authUser => {
    //find the school id
    const schoolId = authUser.schoolId
    return await galleryRepository.findAllByCondition({ schoolId: schoolId })
  },
  addSchoolEvents: async (adminDetails, eventInfo) => {
    //first find the schoolId
    const schoolId = adminDetails.schoolId
    if (!eventInfo.class || !eventInfo.section) {
      eventInfo.classSectionId = null
    } else {
      const classAndSection = await getClassAndSection(
        eventInfo.class,
        eventInfo.section,
        schoolId
      )
      if (!classAndSection) {
        throw new NotFoundError([
          'Class and section does not exit in the school'
        ])
      }
      eventInfo.classSectionId = classAndSection.id
    }
    eventInfo.schoolId = schoolId
    return await eventRepository.create(eventInfo)
  },
  getSchoolEvents: async (authUser, eventfilters) => {
    //first find the schoolId
    const schoolId = authUser.schoolId
    if (!eventfilters.class || !eventfilters.section) {
      eventfilters.classSectionId = null
    } else {
      const classAndSection = await getClassAndSection(
        eventfilters.class,
        eventfilters.section,
        schoolId
      )
      if (!classAndSection) {
        throw new NotFoundError([
          'Class and section does not exit in the school'
        ])
      }
      eventfilters.classSectionId = classAndSection.id
    }
    eventfilters.schoolId = schoolId
    return await schoolRepository.getEvents(eventfilters)
  },

  updateSchoolEvents: async (adminDetails, eventInfo, params) => {
    //first find the schoolId
    const schoolId = adminDetails.schoolId
    const eventId = params.eventId
    if (!eventInfo.class || !eventInfo.section) {
      eventInfo.classSectionId = null
    } else {
      const classAndSection = await getClassAndSection(
        eventInfo.class,
        eventInfo.section,
        schoolId
      )
      if (!classAndSection) {
        throw new NotFoundError([
          'Class and section does not exit in the school'
        ])
      }
      eventInfo.classSectionId = classAndSection.id
    }
    eventInfo.schoolId = schoolId
    return await eventRepository.update(eventInfo, eventId)
  },
  deleteSchoolEvents: async (adminDetails, params) => {
    //first find the schoolId
    const schoolId = adminDetails.schoolId
    const schoolUuid = params.uuid
    const schoolDetail = await schoolRepository.findById(schoolUuid)
    if (schoolDetail.id !== schoolId) {
      throw BadRequestError(['You are not authorized to access this content'])
    }
    const eventId = params.eventId

    return await eventRepository.delete(eventId)
  },

  createSchoolTicket: async (authUser, ticketBody) => {
    //first find the schoolId
    ticketBody.schoolId = authUser.schoolId
    ticketBody.userId = authUser.id
    return await schoolTicketRepository.create(ticketBody)
  },

  updateSchoolTicket: async (authUser, ticketStatus, ticketId) => {
    const ticketDetails = schoolTicketRepository.findByCondition({
      uuid: ticketId,
      userId: authUser.id,
      schoolId: authUser.schoolId
    })
    if (!ticketDetails) {
      throw NotFoundError(['No ticket with the ID exists'])
    }
    ticketDetails.status = ticketStatus
    return await schoolTicketRepository.update(ticketDetails, ticketId)
  },


  addSchoolEResources: async (authUser, resourceInfo) => {
    //first find the schoolId
    resourceInfo.schoolId = authUser.schoolId
    let classSection = await getClassAndSection(resourceInfo.class, resourceInfo.section, authUser.schoolId)
    resourceInfo.classSectionId=classSection.id;
    return await eResourceRepository.create(resourceInfo)
  },
  getSchoolEResources: async (authUser, filters) => {
    //first find the schoolId
    filters.schoolId = authUser.schoolId
    let classSection = await getClassAndSection(filters.class, filters.section, authUser.schoolId)
    filters.classSectionId=classSection.id;
    return await eResourceRepository.getEresources(filters)
  },
}
