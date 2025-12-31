export interface AgentCard {
  id: number;
  icon?: string; // Material icon name or path to image
  title: string;
  subtitle: string;
  tags: string[];
  date: string;
  author: string;
  isLocked: boolean;
  isHighlighted?: boolean;
}

export type ViewMode = 'grid' | 'list';

export type SortOrder = 'newFirst' | 'oldFirst';
