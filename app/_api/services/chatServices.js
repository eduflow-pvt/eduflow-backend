const ChatRepository = require('../repositories/chatRepository');
const { Chat,ClassSection,User } = require('../../../models');
const BaseRepository = require('../repositories/baseRepository')
const chatRepository = new ChatRepository(Chat);
const classSectionRepository = new BaseRepository(ClassSection)
const UnprocessableEntityError = require('../../errors/unprocessableEntityError')
const NotFoundError = require('../../errors/notFoundError')
const BadRequestError = require('../../errors/badRequestError');
const PusherService = require('../../_services/pusher/pusher.service');
const pusherService=new PusherService();
const { commonTransformer } = require('../../transformers/commonTransformer')

module.exports = {
    getAllMessages: async (authUser,query) => {
      const classSectionDetails=await classSectionRepository.findById(query.classSectionId)
      if(!classSectionDetails){
        throw new NotFoundError(['ClassSectionId does not exist'])
      }
      else{
        const chats= await chatRepository.getAllMessages(classSectionDetails.id)
        return chats;
      }
        
    },
    createMessage: async (authUser,data) => {
      //find the schoolId of the class section
      const classSectionDetails=await classSectionRepository.findById(data.classSectionId)
      if(!classSectionDetails){
        throw new NotFoundError(['ClassSectionId does not exist'])
      }
      else{
        data.userId=authUser.id
        data.classSectionId=classSectionDetails.id;
        const chat= await chatRepository.create(data)
        const message = {
          channel: classSectionDetails.uuid,
          data: commonTransformer(chat),
          event: 'USER'
      };
        await pusherService.sendMessage(message)
        return chat;
      }

      
  }
}
