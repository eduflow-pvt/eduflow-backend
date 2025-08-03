const TicketRepository = require('../repositories/ticketRepository');
const { Ticket } = require('../../../models');
const { createTicket } = require('../controllers/ticketController');

const ticketRepository = new TicketRepository(Ticket);

module.exports = {
    getAllTickets: async () => {
        return await ticketRepository.findAll()
    },
    createTicket: async (ticketDetails) => {
        return await ticketRepository.create(ticketDetails)
    },
    updateTicket: async (data, id) => {
        return await ticketRepository.update(data, id)
    }
}
