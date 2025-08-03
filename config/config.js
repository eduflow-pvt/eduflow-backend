const dotenv = require('dotenv');
dotenv.config();
module.exports = {
    "development": {
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT,
        // operatorsAliases: false,
        // email_host: process.env.EMAIL_HOST,
        // email_port: process.env.EMAIL_PORT,
        // email_user: process.env.EMAIL_USER,
        // email_pass: process.env.EMAIL_PASS,

    },
    "test": {
        "username": "root",
        "password": null,
        "database": "database_test",
        "host": "127.0.0.1",
        "dialect": "mysql",
        "operatorsAliases": false
    },
    "production": {
        "username": "root",
        "password": null,
        "database": "database_production",
        "host": "127.0.0.1",
        "dialect": "mysql",
        "operatorsAliases": false
    }
}
