const nodemailer = require("nodemailer");
require("dotenv").config();
//nodemailer transporter
let transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER, // generated ethereal user
    pass: process.env.EMAIL_PASS, // generated ethereal password
  },
});
//Notify recruiter for new application
let sendSignUpMailToAdmin = (userDetails, token) => {
  async function main() {
    let frontEndUrl = `https://eduflow.com/activate/?token=${token}`;
    let info = await transporter.sendMail({
      from: '"Ashutosh Dwivedi 👻" <heyindia.ashutosh@gmail.com>', // sender address
      to: userDetails.email, // list of receivers
      subject: `Eduflow account Activation ✔`, // Subject line
      text: "Hello " + userDetails.name, // plain text body
      html: `Hello ${userDetails.name}, <br>
          Your school has been registered with Eduflow India. Please use this link to generate your password and activate your account.<br>
          Just follow this <a href="${frontEndUrl}">link</a> and fill in your credentials
          `, // html body
    });
    console.log("Message sent: %s", info.messageId);
  }
  main().catch(console.error);
};

let sendSignUpMailToStudentOrTeacher = (userDetails, token) => {
  async function main() {
    let frontEndUrl = `https://eduflow.com/activate/?token=${token}`;
    let info = await transporter.sendMail({
      from: '"Ashutosh Dwivedi 👻" <heyindia.ashutosh@gmail.com>', // sender address
      to: userDetails.email, // list of receivers
      subject: `Eduflow account Activation ✔`, // Subject line
      text: "Hello " + userDetails.name, // plain text body
      html: `Hello ${userDetails.name}, <br>
          Please use this link to generate your password and activate your account.<br>
          Just follow this <a href="${frontEndUrl}">link</a> and fill in your credentials
          `, // html body
    });
    console.log("Message sent: %s", info.messageId);
  }
  main().catch(console.error);
};

let sendForgotPasswordEmail = (userDetails, otp) => {
  async function main() {
    let info = await transporter.sendMail({
      from: '"Ashutosh Dwivedi 👻" <heyindia.ashutosh@gmail.com>', // sender address
      to: userDetails.email, // list of receivers
      subject: `OTP For eduFlow account 👋 `, // Subject line
      text: "Hello " + userDetails.name, // plain text body
      html: `Hello ${userDetails.name}<br>
            Seems like you forgot your password <br>
            Here is the OTP to change your password :<br>
            Otp: ${otp}<br>
            <br>
            Don't share it with anyone else. 👍 :)
            `, // html body
    });
    console.log("Message sent: %s", info.messageId);
  }
  main().catch(console.error);
};

let sendPasswordResetSuccessfulEmail = (userDetails) => {
  async function main() {
    let info = await transporter.sendMail({
      from: '"Ashutosh Dwivedi 👻" <heyindia.ashutosh@gmail.com>', // sender address
      to: userDetails.email, // list of receivers
      subject: `Password reset successfully 🧑🏼‍💻 `, // Subject line
      text: "Hello " + userDetails.name, // plain text body
      html: `Hello ${userDetails.name}<br>
              Your password has been reset successfully. Please login with new password. 👍 :)
              `, // html body
    });
    console.log("Message sent: %s", info.messageId);
  }
  main().catch(console.error);
};

module.exports = {
  sendSignUpMailToAdmin,
  sendSignUpMailToStudentOrTeacher,
  sendForgotPasswordEmail,
  sendPasswordResetSuccessfulEmail,
};
