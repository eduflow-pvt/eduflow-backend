const Pusher = require('pusher')
const UnprocessableEntityError = require('../../errors/unprocessableEntityError');
require('dotenv').config();

const pusher = new Pusher({
    appId: process.env.PUSHER_APP_ID,
    key: process.env.PUSHER_APP_KEY,
    secret: process.env.PUSHER_APP_SECRET,
    cluster: process.env.PUSHER_APP_CLUSTER,
    useTLS: process.env.PUSHER_USE_TLS === 'true'
});

class PusherService {
    constructor() {

    }

    async sendMessage(msg) {
        const { channel, event, data } = msg;
        await pusher.trigger(channel,event,data);
    }
}
module.exports = PusherService;