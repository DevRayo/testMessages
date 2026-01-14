import { GenericOutboundMessageDto, SendResponse } from './dto/generic-outbound-message.dto';

/**
 * Interface that all sender platforms must implement
 */
export interface ISenderPlatform {
  /**
   * Send a message through this platform
   */
  send(message: GenericOutboundMessageDto): Promise<SendResponse>;

  /**
   * Validate if the platform is properly configured
   */
  isConfigured(): boolean;

  /**
   * Get the platform's name
   */
  getName(): string;

  /**
   * Get required configuration keys
   */
  getRequiredConfig(): string[];

  /**
   * Authenticate if needed (OAuth, tokens, etc.)
   */
  authenticate?(): Promise<void>;
}
