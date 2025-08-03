const UserRepository = require("../repositories/userRepository");
const SchoolRepository = require("../repositories/schoolRepository");

const { Op } = require("sequelize");
const BaseRepository = require("../repositories/baseRepository");
const {
  School,
  User,
  VerificationToken,
  Class,
  Section,
  ClassSection,
  Leave,
  Attendance
} = require("../../../models");
const {
  secureToken,
  generateRegistrationNo,
} = require("../../utilities/helpers.util");
const {
  sendSignUpMailToStudentOrTeacher,
} = require("../../_services/mail/sendMail");
const { v4: uuidv4 } = require("uuid");
const moment = require('moment')
const UnprocessableEntityError = require("../../errors/unprocessableEntityError");

const UnauthorizedError = require("../../errors/unauthorizedError");


const NotFoundError = require("../../errors/notFoundError");

const userRepository = new UserRepository(User);
const schoolRepository = new SchoolRepository(School);
const { getRoleId,getRoleName } = require("../../constants/roles");
const BadRequestError = require("../../errors/badRequestError");

const classRepository = new BaseRepository(Class);
const sectionRepository = new BaseRepository(Section);
const classSectionRepository = new BaseRepository(ClassSection);
const leaveRepository=new BaseRepository(Leave);
const attendanceRepository=new BaseRepository(Attendance);
function generateSchoolCode(name) {
  let abbrev = name
    .split(" ")
    .map((item) => item[0].toUpperCase())
    .join("");
  abbrev += Math.floor(1000 + Math.random() * 9000);
  return abbrev;
}
async function getClassAndSection(className, sectionName, schoolId) {
  const classDetails = await classRepository.findByCondition({
    name: className,
  });
  const sectionDetails = await sectionRepository.findByCondition({
    name: sectionName,
  });
  const classAndSection = await classSectionRepository.findByCondition({
    classId: classDetails.id,
    sectionId: sectionDetails.id,
    schoolId: schoolId,
  });
  return classAndSection;
}
module.exports = {
  createUser: async (adminDetails, userDetails) => {
    console.log(userDetails);
    //find the school code of the admin : who is creating user
    //first check if user already exists
    const condition = {
      [Op.or]: [{ mobile: userDetails.mobile }, { email: userDetails.email }],
    };
    //   { mobile: req.body.mobile, email: req.body.email }
    const isAlreadyExixsts = await userRepository.findByCondition(condition);
    if (isAlreadyExixsts) {
      throw new UnprocessableEntityError([
        "User with same number or Email already exists",
      ]);
    }
    //check the role: What user want to create ?: teacher or student
    userDetails.schoolId = adminDetails.schoolId;
    userDetails.roleId = getRoleId[userDetails.role];

    const schoolDetails = await schoolRepository.findByPk(
      adminDetails.schoolId
    );

    //find shool details:

    if (userDetails.class && userDetails.section) {
      const classAndSection = await getClassAndSection(
        userDetails.class,
        userDetails.section,
        adminDetails.schoolId
      );
      if (!classAndSection) {
        throw new NotFoundError([
          "Class and section does not exit in the school",
        ]);
      }
      console.log("classSEctions", classAndSection);
      userDetails.classSectionId = classAndSection.id;
    }
    //check if another user with same rollNo already exists

    //ADD THE REGISTRATION NO HERE
    if (userDetails.role === "student") {
      userDetails.registrationNo = generateRegistrationNo(
        schoolDetails.name,
        userDetails.class,
        userDetails.section,
        userDetails.admissionNo
      );
      //check if another user with same rollNo already exists
      const userRegistered = await userRepository.findByCondition({
        registrationNo: userDetails.registrationNo,
      });
      if (userRegistered) {
        throw new BadRequestError([
          "Another student with same Admission No Already exists",
        ]);
      }
    }
    const user = await userRepository.create(userDetails);
    // console.log("user details", user)
    //verification token save for the admin
    const verificationToken = {
      userId: user.id,
      token: secureToken(),
    };
    const token = await VerificationToken.create(verificationToken);
    await sendSignUpMailToStudentOrTeacher(user, token.token);
    if (token) {
      return user;
    } else {
      throw new Error("Can not create user.");
    }
  },

  applyForLeave: async (authUser, leaveDetails) => {
    leaveDetails.userId=authUser.id;
    return await leaveRepository.create(leaveDetails);
  },



  // },
  updateLeaveStatus: async (authUser,leaveId,status) => {
    const leaveDetails=await leaveRepository.findById(leaveId);
    if(!leaveDetails){
      throw new NotFoundError(["No leaves found with this id"])
    }
    leaveDetails.status=status;
    const appliedBy=leaveDetails.userId;
    const appliedByUserDetails=await userRepository.findByPk(appliedBy);
    let appliedUserRoleName=null;
    if(appliedByUserDetails.roleId){
      //get role name
     appliedUserRoleName=getRoleName[appliedByUserDetails.roleId];
    }
    //applied user ka roleName a gaya
    //check the roleName of the authUser
    const authUserRoleName=getRoleName[authUser.roleId];
    if(authUserRoleName=='teacher' && appliedUserRoleName=='student'){
      return await leaveRepository.update(leaveDetails,leaveId);
    }
    else if(authUserRoleName=='admin' && appliedUserRoleName=='teacher'){
      return await leaveRepository.update(leaveDetails,leaveId);
    }
    else{
      throw new UnauthorizedError(["Not authorized to do that"]);
    }

  },

  getLeaves: async (authUser) => {
    return await leaveRepository.findAllByCondition({userId:authUser.id})
  },

  getAttendanceOfAUser: async (userId) => {
    const user= await userRepository.findById(userId);
    if(!user){
      throw new NotFoundError(['No user found with this id'])
    }
    
    return await attendanceRepository.findAllByCondition({userId:user.id})
  },

  createAttendance: async (authUser, attendanceDetails) => {
    const {userId}=attendanceDetails;
    const user=await userRepository.findById(userId);
    if(!user){
      throw new UnprocessableEntityError(["No user exists with this id"])
    } 
    else{
      attendanceDetails.userId=user.id;
      const attendance=await attendanceRepository.findByCondition({userId:user.id,date: {
        [Op.between]: [moment().startOf('day').toISOString(), moment().endOf('day').toISOString()]
    }})
      if(attendance){
        throw new BadRequestError(["Today's Attendance already marked for this student."])
      }

      const userRoleName=getRoleName[user.roleId];
      const authUserRoleName=getRoleName[authUser.roleId];
      console.log(userRoleName,authUserRoleName);
      if(authUserRoleName=='teacher' && userRoleName=='student'){
        return await attendanceRepository.create(attendanceDetails);
      }
      else if(authUserRoleName=='admin' && userRoleName=='teacher'){
        return await attendanceRepository.create(attendanceDetails);
      }
      else{
        throw new UnauthorizedError(["Not authorized to do that"]);
      }

    }
  },



  updateAttendance: async (authUser,attendanceId,status) => {
    const attendanceDetails=await attendanceRepository.findById(attendanceId);
    if(!attendanceDetails){
      throw new NotFoundError(["No attendance found with this id"])
    }
    attendanceDetails.status=status;
    const userId=attendanceDetails.userId;
    const userDetails=await userRepository.findByPk(userId);
    let userRoleName=null;
    if(userDetails.roleId){
      //get role name
      userRoleName=getRoleName[userDetails.roleId];
    }
    //applied user ka roleName a gaya
    //check the roleName of the authUser
    const authUserRoleName=getRoleName[authUser.roleId];
    if(authUserRoleName=='teacher' && userRoleName=='student'){
      return await attendanceRepository.update(attendanceDetails,attendanceId);
    }
    else if(authUserRoleName=='admin' && userRoleName=='teacher'){
      return await attendanceRepository.update(attendanceDetails,attendanceId);
    }
    else{
      throw new UnauthorizedError(["Not authorized to do that"]);
    }
    
  },


};
