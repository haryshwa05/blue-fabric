export interface PdfFile {
  name: string;
  size: number; // Size in bytes
}

export interface PdfFilesResponse {
  files: PdfFile[];
}

export interface AgentCard {
  id: number; // Will be generated client-side
  icon: string; // Default or based on logic
  title: string; // From PdfFile.name
  // subtitle: string; // Removed based on previous request
  tags: string[]; // Can be empty or default
  // date: string; // Removed based on previous request
  fileSize?: number; // From PdfFile.size (original bytes)
  formattedFileSize?: string; // For display (e.g., "1.2 MB")
  // isLocked: boolean; // Removed based on previous request (lock icon removal)
  isHighlighted?: boolean; // For UI state
}

export enum ViewMode { // Kept if sort/filter UI might imply future views, otherwise can be removed if strictly list only forever
  Grid = 'grid',
  List = 'list'
}

export enum SortOrder {
  // NewFirst = 'newFirst', // Replaced by title/name sorting
  // OldFirst = 'oldFirst'   // Replaced by title/name sorting
  TitleAZ = 'titleAsc',      // Sort by title A-Z
  TitleZA = 'titleDesc'     // Sort by title Z-A
}
