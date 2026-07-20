import type { AIModelAdapter, ChatMessage } from '@ai-workspace/ai-core';
import type { Logger } from '@ai-workspace/logger';

export interface AgentRuntimeOptions {
  model: AIModelAdapter;
  logger: Logger;
}

export const createAgentRuntime = ({ model, logger }: AgentRuntimeOptions) => ({
  run: async (messages: ChatMessage[]) => {
    logger.info('Running agent workflow', { messages: messages.length });
    return model.generate(messages);
  },
});
