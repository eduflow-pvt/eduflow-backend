var aws = require('aws-sdk');
require('dotenv').config();
aws.config.update({
    accessKeyId: process.env.S3_ACCESS_KEY,
    secretAccessKey: process.env.S3_SECRET_KEY,
    region: process.env.S3_REGION,
});
module.exports = aws;
