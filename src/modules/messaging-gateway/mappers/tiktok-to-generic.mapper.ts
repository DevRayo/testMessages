import { GenericMessageDto } from '../dto/generic-message.dto';
import { IMessageMapper } from './mapper.interface';

/**
 * Mapper to transform TikTok webhook messages to Generic format
 */
export class TikTokToGenericMapper implements IMessageMapper {
  /**
   * Maps a TikTok message to generic message format
   * @param tiktokMessage - Message from TikTok webhook
   * @param destination - Destination identifier (channel ID, etc.)
   * @returns Generic message DTO
   */
  toGeneric(tiktokMessage: any, destination: string): GenericMessageDto {
    const message = tiktokMessage.message || tiktokMessage;
    const sender = message.sender || {};
    const content = message.content || {};

    const genericMessage: GenericMessageDto = {
      source: 'tiktok',
      destination: destination,
      content: {
        text: this.extractMessageBody(content),
        type: message.message_type,
      },
      sender: {
        id: sender.id || sender.user_id || message.conversation_id,
        nickname: sender.nickname || sender.display_name || 'TikTok User',
        avatar: sender.avatar_url || sender.profile_picture_url,
      },
      metadata: {
        external_id: message.message_id || message.id,
        conversation_id: message.conversation_id,
        message_type: message.message_type,
        timestamp: message.timestamp || message.created_at,
        tiktok_sender: sender,
      },
    };

    if (content.attachment_url || content.media_url) {
      genericMessage.content.attachmentUrl = content.attachment_url || content.media_url;
      genericMessage.content.attachmentFilename =
        content.attachment_filename || this.generateFilename(content);
    }

    if (content.location) {
      genericMessage.content.location = `${content.location.latitude} ${content.location.longitude}`;
    }

    return genericMessage;
  }

  /**
   * Extract message body text from TikTok content
   */
  private extractMessageBody(content: any): string {
    if (typeof content === 'string') {
      return content;
    }

    if (content.text) {
      return content.text.body || content.text;
    }

    if (content.body) {
      return content.body;
    }

    if (content.message) {
      return content.message;
    }

    return '[No text content]';
  }

  /**
   * Generate filename for attachment based on content type
   */
  private generateFilename(content: any): string {
    const messageType = content.message_type || content.type || 'file';
    const timestamp = Date.now();

    const extensionMap: Record<string, string> = {
      image: 'jpg',
      video: 'mp4',
      audio: 'mp3',
      document: 'pdf',
    };

    const extension = extensionMap[messageType.toLowerCase()] || 'bin';

    return `tiktok_${messageType}_${timestamp}.${extension}`;
  }
}
