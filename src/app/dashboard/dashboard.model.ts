export type MessageSide = 'left' | 'right';

export interface ChatMessage {
  name: string;
  img: string;
  side: MessageSide;
  text: string;
  timestamp: Date; // Added for completeness, can be formatted as needed
  isLoading?: boolean; // Optional: for messages that are loading content
}

export interface WebhookResponse {
  answer: string;
}

export interface Card {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  tags: string[];
  date: string;
  author: string;
  isLocked: boolean;
  imageUrl: string;
}

export interface Message {
  name: string;
  img: string;
  side: MessageSide;
  text: string;
  isLoading: boolean;
  timestamp: string;
  actions?: {
    liked: boolean;
    disliked: boolean;
    canRefresh: boolean;
  }
}
