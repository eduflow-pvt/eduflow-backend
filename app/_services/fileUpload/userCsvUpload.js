require('dotenv').config()
const aws = require('../aws/s3.service');
const s3 = new aws.S3();
const multer = require('multer');
const multerS3 = require('multer-s3');
const UnprocessableEntityError = require('../../errors/unprocessableEntityError')


var userCsvUpload = (folderName) => {
    return multer({
        limits: { fileSize: 1024 * 1024 * 1 }, //Max 1 MB file allowed
        fileFilter: (req, file, cb) => {
            if (file.mimetype.match(/\/(csv)$/)) {
                cb(null, true)

            } else {
                return cb(new UnprocessableEntityError(['Only csv files allowed'], "only csv Files allowed"))
            }

        },
        storage: multer.diskStorage({
            destination: function (req, file, cb) {
                cb(null, 'uploads/')
            },
            filename: function (req, file, cb) {
                cb(null, file.fieldname + '-' + Date.now() + '.csv')
            }
        })
    })
}

module.exports = userCsvUpload;
