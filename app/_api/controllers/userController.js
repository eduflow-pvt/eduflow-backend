const userServices = require("../services/userServices");
const { commonTransformer } = require('../../transformers/commonTransformer');
const { userTransformer } = require('../../transformers/userTransfomer')
const csv = require('csv-parser')
const fs = require('fs')

module.exports = {


    createUser: async (req, res, next) => {
        try {
            const user = await userServices.createUser(req.user, req.body);
            if (user) {
                return res.success({ code: 201, message: 'Created', data: userTransformer(user) });
            }
        }
        catch (err) {
            next(err)
        }


        // return res.error({ code: 500 })
    },






    /*
     User's attendance controller starts
    */
    createAttendance: async (req, res, next) => {
        try {
            const user = await userServices.createAttendance(req.user, req.body);
            if (user) {
                return res.success({ code: 201, message: 'Created', data: commonTransformer(user) });
            }
        }
        catch (err) {
            next(err)
        }
    },
    updateAttendance: async (req, res, next) => {
        try {
            const user = await userServices.updateAttendance(req.user,req.params.id, req.body.status);
            if (user) {
                return res.success({ code: 200, message: 'Created', data: commonTransformer(user) });
            }
        }
        catch (err) {
            next(err)
        }
    },

    getAttendanceOfAUser: async (req, res, next) => {
        try {
            const attendances = await userServices.getAttendanceOfAUser(req.params.id);
            if (attendances) {
                return res.success({ code: 200, message: 'success', data: commonTransformer(attendances) });
            }
        }
        catch (err) {
            next(err)
        }
    },

    // createTeacherAttendance: async (req, res, next) => {
    //     try {
    //         const user = await userServices.createUser(req.user, req.body);
    //         if (user) {
    //             return res.success({ code: 201, message: 'Created', data: commonTransformer(user) });
    //         }
    //     }
    //     catch (err) {
    //         next(err)
    //     }
    // },
    // updateTeacherAttendance: async (req, res, next) => {
    //     try {
    //         const user = await userServices.createUser(req.user, req.body);
    //         if (user) {
    //             return res.success({ code: 201, message: 'Created', data: commonTransformer(user) });
    //         }
    //     }
    //     catch (err) {
    //         next(err)
    //     }
    // },
    /*
    Users's attendance controller ends
    */

    /*
    Import users statrs 
    */
    importUsers: async (req, res, next) => {
        try {
            const users = [];
            if (req.file && req.file.path) {
                fs.createReadStream(req.file.path)
                    .pipe(csv())
                    .on('data', (data) => results.push(users))
                    .on('end', () => {

                    });
            }

        }
        catch (err) {
            next(err)
        }
    },


    applyForLeave: async (req, res, next) => {
        try {
            const leave = await userServices.applyForLeave(req.user, req.body);
            if (leave) {
                return res.success({ code: 201, message: 'Created', data: commonTransformer(leave) });
            }
        }
        catch (err) {
            next(err)
        }
    },
    updateLeaveStatus: async (req, res, next) => {
        try {
            const leave = await userServices.updateLeaveStatus(req.user,req.params.id, req.body.status);
            if (leave) {
                return res.success({ code: 200, message: 'Leave updated successfully', data: commonTransformer(leave) });
            }
        }
        catch (err) {
            next(err)
        }
    },

    getLeaves: async (req, res, next) => {
        try {
            const leaves = await userServices.getLeaves(req.user);
            if (leaves) {
                return res.success({ code: 200, message: 'success', data: commonTransformer(leaves) });
            }
        }
        catch (err) {
            next(err)
        }
    },



}
