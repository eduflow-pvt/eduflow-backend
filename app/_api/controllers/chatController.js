const chatServices = require("../services/chatServices");
const { commonTransformer } = require('../../transformers/commonTransformer')
module.exports = {
    getAllMessages: async (req, res,next) => {


        try {
            const chats = await chatServices.getAllMessages(req.user, req.query);

            if (chats) {
                return res.success({ code: 200, message: 'List of all messages', data: commonTransformer(chats) });
            }
        }
        catch (err) {
            next(err)
        }
    },
    createMessage: async (req, res,next) => {


        try {
            const chat = await chatServices.createMessage(req.user, req.body);

            if (chat) {
                return res.success({ code: 201, message: 'created Chat', data: commonTransformer(chat) });
            }
        }
        catch (err) {
            next(err)
        }
    }
}
