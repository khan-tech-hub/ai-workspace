import type { AIModelAdapter, ChatMessage } from '@ai-workspace/ai-core';

export class OpenAIAdapter implements AIModelAdapter {
  async generate(messages: ChatMessage[]): Promise<string> {
    return `OpenAI response for ${messages.length} messages`;
  }
}
