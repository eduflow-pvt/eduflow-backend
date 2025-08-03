require('dotenv').config()
const aws = require('../aws/s3.service');
const s3 = new aws.S3();
const multer = require('multer');
const multerS3 = require('multer-s3');

var upload = multer({
    limits: { fileSize: 1024 * 1024 * 1 }, //Max 1 MB file allowed
    fileFilter: (req, file, cb) => {
        console.log(file.mimetype)
        if (file.mimetype.match(/\/(jpg|jpeg|png)$/)) {

            cb(null, true)

        } else {
            return cb(new Error('Only jpeg,jpg and png images allowed'))
        }

    },
    storage: multerS3({
        s3: s3,
        contentType: multerS3.AUTO_CONTENT_TYPE,
        acl: 'public-read',
        bucket: process.env.S3_BUCKET,
        key: function (req, file, cb) {
            cb(null, Date.now() + file.originalname); //use Date.now() for unique file keys
        },

    }),
});
module.exports = upload;
