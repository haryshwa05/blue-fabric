import { Component, OnInit } from '@angular/core';
import { AgentCard, SortOrder, ViewMode } from './my-submissions.model'; // ViewMode might be removed if not used
import { MySubmissionsService } from './my-submissions.service';
import { SnackbarService } from '../core/snackbar/snackbar.service'; // Corrected import path

@Component({
  selector: 'app-my-submissions',
  templateUrl: './my-submissions.component.html',
  styleUrls: ['./my-submissions.component.scss'],
  standalone: false, // standalone: false, // This was in history, ensuring it's as intended 
})
export class MySubmissionsComponent implements OnInit {
  // Make enums available in the template
  public SortOrder = SortOrder;
  public ViewMode = ViewMode;

  agentCards: AgentCard[] = []; // Initialize as empty, will be populated from API
  searchTerm: string = '';
  filteredCards: AgentCard[] = [];
  currentView: ViewMode = ViewMode.List; // Default to list view
  showFilterDropdown: boolean = false;
  currentSortOrder: SortOrder = SortOrder.TitleAZ; // Default sort order by Title A-Z

  isLoading: boolean = false;
  errorFetchingData: string | null = null;
  // isDeletingCard: { [cardId: number]: boolean } = {}; // For individual card delete state, if needed later

  constructor(
    private mySubmissionsService: MySubmissionsService,
    private snackbarService: SnackbarService
  ) {
    // this.onSearch(); // Removed: call after data is fetched in ngOnInit
  }

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData(): void {
    this.isLoading = true;
    this.errorFetchingData = null;
    this.mySubmissionsService.getPdfFiles().subscribe({
      next: (pdfFiles) => {
        this.agentCards = pdfFiles.map((file, index) => ({
          id: index + 1, // Simple sequential ID
          icon: 'article', // Default icon for PDF files
          title: file.name,
          tags: ['PDF'], // Default tag
          fileSize: file.size,
          formattedFileSize: this.formatFileSize(file.size),
          isHighlighted: false, // Default
        }));
        this.onSearch(); // Initialize filtered list and apply default sort
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching PDF files in component:', err);
        const errorMessage = err.message || 'Failed to load submissions. Please try again later.';
        this.errorFetchingData = errorMessage;
        // this.snackbarService.show({ message: errorMessage, type: 'error' }); // Optional: Show error in snackbar too
        this.isLoading = false;
        this.agentCards = []; // Clear any potentially stale data
        this.filteredCards = [];
      }
    });
  }

  formatFileSize(bytes: number, decimals = 2): string {
    if (bytes === undefined || bytes === null || bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  toggleFilterDropdown(): void {
    this.showFilterDropdown = !this.showFilterDropdown;
  }

  applySort(order: SortOrder): void {
    this.currentSortOrder = order;
    this.sortCards();
    this.showFilterDropdown = false;
  }

  private sortCards(): void {
    if (!this.filteredCards) return;

    this.filteredCards.sort((a, b) => {
      const titleA = a.title.toLowerCase();
      const titleB = b.title.toLowerCase();

      if (this.currentSortOrder === SortOrder.TitleAZ) {
        return titleA.localeCompare(titleB);
      } else if (this.currentSortOrder === SortOrder.TitleZA) {
        return titleB.localeCompare(titleA);
      }
      return 0;
    });
  }

  onSearch(): void {
    if (!this.searchTerm) {
      this.filteredCards = [...this.agentCards];
    } else {
      this.filteredCards = this.agentCards.filter(card =>
        card.title.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    this.sortCards();
  }

  onDeleteCard(card: AgentCard): void {
    if (!card || !card.title) {
      this.snackbarService.show('Cannot delete file: missing information.', 'error');
      return;
    }

    // Optional: Add confirmation dialog here before deleting
    // const confirmed = confirm(`Are you sure you want to delete "${card.title}"?`);
    // if (!confirmed) return;

    // this.isDeletingCard[card.id] = true; // If using individual loading state
    this.isLoading = true; // Use global loading indicator for now

    this.mySubmissionsService.deletePdfFile(card.title).subscribe({
      next: () => {
        this.snackbarService.show(`'${card.title}' deleted successfully.`, 'success');
        this.fetchData(); // Re-fetch the list to reflect deletion
        // If not re-fetching, remove locally:
        // this.agentCards = this.agentCards.filter(c => c.id !== card.id);
        // this.onSearch();
        // this.isLoading = false; // Set to false if not calling fetchData()
        // delete this.isDeletingCard[card.id];
      },
      error: (err) => {
        const errorMessage = err.message || 'Failed to delete file.';
        this.snackbarService.show(errorMessage, 'error');
        this.isLoading = false; // Ensure loading is stopped on error
        // delete this.isDeletingCard[card.id];
      }
    });
  }
}
