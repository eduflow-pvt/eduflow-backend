const ticketServices = require("../services/ticketServices");
const { commonTransformer } = require('../../transformers/commonTransformer')
module.exports = {
    getAllTickets: async (req, res) => {
        const roles = await ticketServices.getAllTickets();
        if (roles) {
            return res.success({ code: 200, message: 'List of all tickets', data: commonTransformer(roles) });
        }
        return res.error({ code: 500 })
    },
    createTicket: async (req, res) => {
        const ticket = await ticketServices.createTicket(req.body);
        if (ticket) {
            return res.success({ code: 200, message: 'Ticket details', data: commonTransformer(ticket) });
        }
        return res.error({ code: 500 })
    },
    updateTicket: async (req, res, next) => {
        try {
            const ticket = await ticketServices.updateTicket(req.body, req.params.id);
            if (ticket) {
                return res.success({ code: 200, message: 'Ticket updated successfully', data: commonTransformer(ticket) });
            }
        }
        catch (err) {
            next(err);
        }
    }
}
