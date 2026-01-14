import { GenericMessageDto, MessageResponse } from '../dto/generic-message.dto';

/**
 * Interface that all messaging providers must implement
 * This ensures consistency across different messaging platforms
 */
export interface IMessagingProvider {
  /**
   * Send a message through this provider
   * @param message - Generic message to send
   * @returns Response with success status and details
   */
  send(message: GenericMessageDto): Promise<MessageResponse>;

  /**
   * Validate if the provider is properly configured
   * @returns True if all required configuration is present
   */
  isConfigured(): boolean;

  /**
   * Get the provider's name/type
   * @returns Provider identifier
   */
  getName(): string;

  /**
   * Get provider-specific configuration requirements
   * @returns Array of required configuration keys
   */
  getRequiredConfig(): string[];
}
