export interface PromptTemplate {
  id: string;
  content: string;
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIModelAdapter {
  generate(messages: ChatMessage[]): Promise<string>;
}
