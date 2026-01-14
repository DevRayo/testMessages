import { GenericMessageDto } from '../../dto/generic-message.dto';
import { Chat2DeskMessageDto } from './chat2desk.dto';

/**
 * Mapper to transform Generic messages to Chat2Desk format
 */
export class Chat2DeskMapper {
  /**
   * Convert generic message to Chat2Desk specific format
   * @param genericMessage - Generic message DTO
   * @returns Chat2Desk formatted message
   */
  static toChat2Desk(genericMessage: GenericMessageDto): Chat2DeskMessageDto {
    const chat2deskMessage: Chat2DeskMessageDto = {
      channel_id: genericMessage.destination,
      body: genericMessage.content.text,
      from_client: {
        id: genericMessage.sender.id,
        nickname: genericMessage.sender.nickname || 'Unknown User',
        avatar: genericMessage.sender.avatar,
        phone: genericMessage.sender.phone ? Number(genericMessage.sender.phone) : undefined,
        custom_fields: genericMessage.sender.customFields,
      },
      extra_data: {
        external_id: genericMessage.metadata?.external_id || genericMessage.metadata?.message_id,
        conversation_id: genericMessage.metadata?.conversation_id,
        message_type: genericMessage.content.type || genericMessage.metadata?.message_type,
        timestamp: genericMessage.metadata?.timestamp,
        ...genericMessage.metadata,
      },
    };

    if (genericMessage.content.attachmentUrl) {
      chat2deskMessage.attachment = genericMessage.content.attachmentUrl;
      chat2deskMessage.attachment_filename =
        genericMessage.content.attachmentFilename || 'attachment';
    }

    if (genericMessage.content.location) {
      chat2deskMessage.location = genericMessage.content.location;
    }

    return chat2deskMessage;
  }
}
