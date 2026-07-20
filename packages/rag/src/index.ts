import type { DatabaseConnectionOptions } from '@ai-workspace/database';
import type { PromptTemplate } from '@ai-workspace/ai-core';

export interface RAGDocument {
  id: string;
  content: string;
}

export const createRagPipeline = (database: DatabaseConnectionOptions, prompt: PromptTemplate) => ({
  database,
  prompt,
  summarize: (documents: RAGDocument[]) =>
    documents.map((document) => document.content).join('\n---\n'),
});
