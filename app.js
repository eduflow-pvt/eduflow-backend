var express = require("express");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
const chalk = require("chalk");
const dotenv = require("dotenv");
const Sequelize = require("sequelize");
var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var rolesRouter = require("./routes/roles");
var schoolRouter = require("./routes/schools");
var authRouter = require("./routes/auth");
var ticketRouter = require("./routes/ticket");
var uploadRouter = require("./routes/uploads");
var subjectRouter = require("./routes/subject")
var testRouter = require("./routes/tests")
var chatRouter=require("./routes/chats");

const appConfig = require("./config/app-config");
const authenticate = require("./app/_middlewares/permissions/authentication") // middleware for doing authentication

const models = require('./models/index')

const responseProvider = require('./app/_middlewares/responseProvider');

dotenv.config();
/*----------------DB connection starts----------------*/
//connecting with the database
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
  }
);

//check the connection

sequelize
  .authenticate()
  .then(() => {
    console.log("Connection has been established successfully.");
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });

// models.sequelize.sync({ force: true }).then(result => {

// }).catch(err => {

// });

/*----------------DB connection ends----------------*/

var app = express();

const PORT = process.env.PORT || 5000;
const version = appConfig.apiVersion;

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// authenticate each request
// will set `request.user`
app.use(authenticate);

app.use(responseProvider)
// error handler middleware


app.use(version + "/", indexRouter);
app.use(version + "/roles", rolesRouter)
app.use(version + "/schools", schoolRouter)
app.use(version + "/users", usersRouter);
app.use(version + "/tickets", ticketRouter);
app.use(version + "/uploads", uploadRouter);
app.use(version + "/subjects", subjectRouter);
app.use(version + "/tests", testRouter);
app.use(version + "/chats", chatRouter);




app.use(version + "/auth", authRouter);

app.use((error, req, res, next) => {
  res.error({ code: error.status || 500, message: error.message, errors: error.errors });
})

app.use((req, res, next) => {
  res.status(404).send('Not Found')
})


app.listen(PORT, () => {
  console.log(chalk.yellow("server started at PORT ") + chalk.green(PORT));
});
