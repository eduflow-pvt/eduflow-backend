require('dotenv').config()
const axios = require('axios')

module.exports = {
    sendOneTimePassword: async (userDetails) => {
        const { email, mobile } = userDetails;

        const messageBody = {
            authkey: process.env.MSG_91_AUTH_KEY,
            template_id: process.env.MSG_91_TEMPLATE_ID,
            email: email,
            mobile: `91${mobile}`

        }
        const res = await axios.post(`${process.env.MSG_91_API_URL}`, messageBody);
        return await res.data;

    },
    verifyOneTimePassword: async (details) => {
        const { otp, mobile } = details;
        console.log('details', details)

        const body = {
            authkey: process.env.MSG_91_AUTH_KEY,
            otp: otp,
            mobile: `91${mobile}`
        }
        const res = await axios.post(`${process.env.MSG_91_API_URL}/verify`, null, { params: body });
        return await res.data;

    }


}
