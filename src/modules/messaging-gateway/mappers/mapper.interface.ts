import { GenericMessageDto } from '../dto/generic-message.dto';

/**
 * Interface for mapping source-specific messages to generic format
 */
export interface IMessageMapper<TSource = any> {
  /**
   * Map a source-specific message to generic format
   * @param sourceMessage - Message in source-specific format
   * @param destination - Destination identifier
   * @returns Generic message DTO
   */
  toGeneric(sourceMessage: TSource, destination: string): GenericMessageDto;
}
