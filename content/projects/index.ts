import { conversationIntelligenceEngine } from './conversation-intelligence-engine';
import { llmAgentToolGateway } from './llm-agent-tool-gateway';
import { oncointakeAi } from './oncointake-ai';
import { ragKnowledgeAssistant } from './rag-knowledge-assistant';
import type { Project } from './types';

/** Order is display order. The first project gets the large slot on the home page. */
export const projects: [Project, ...Project[]] = [conversationIntelligenceEngine, llmAgentToolGateway, ragKnowledgeAssistant, oncointakeAi];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
