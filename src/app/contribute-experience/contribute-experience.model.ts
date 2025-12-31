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
  selectedFileName?: string; // To store the name of the uploaded file
  fileInputId?: string; // To uniquely identify the file input for each card
  selectedFile?: File; // To store the actual file object for upload
}

export type ViewMode = 'grid' | 'list';

export type SortOrder = 'newFirst' | 'oldFirst';
