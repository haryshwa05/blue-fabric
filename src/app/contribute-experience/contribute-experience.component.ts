import { Component } from '@angular/core';
import { AgentCard, ViewMode, SortOrder } from './contribute-experience.model'; // Import definitions
import { SnackbarService } from '../core/snackbar/snackbar.service';
import { ContributeExperienceService, FileUploadResponse } from './contribute-experience.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-contribute-experience',
  templateUrl: './contribute-experience.component.html',
  styleUrls: ['./contribute-experience.component.scss'], // Corrected to styleUrls
  standalone: false, // Explicitly set to false
})
export class ContributeExperienceComponent {
  agentCards: AgentCard[] = [
    {
      id: 1,
      icon: 'smart_toy', 
      title: 'Suspicious Transaction Monitoring (AML)',
      subtitle: 'Suspicious Transaction',
      tags: ['Creation In Progress', 'Automation', 'Genai'],
      date: '2025-05-23 16:30:52',
      author: 'Priya Sharma',
      isLocked: true,
      isHighlighted: false,
      selectedFileName: undefined,
      fileInputId: 'upload-input-1',
      selectedFile: undefined
    },
    {
      id: 2,
      icon: 'smart_toy',
      title: 'Credit Risk Scoring ',
      subtitle: 'Credit Risk',
      tags: ['Creation In Progress', 'Automation', 'Genai'],
      date: '2025-05-15 00:54:04',
      author: 'Viswanath Sampath',
      isLocked: true,
      isHighlighted: true, 
      selectedFileName: undefined,
      fileInputId: 'upload-input-2',
      selectedFile: undefined
    },
    {
      id: 3,
      icon: 'smart_toy',
      title: 'Currency in Circulation Monitoring',
      subtitle: 'Currency',
      tags: ['Creation In Progress', 'Automation', 'Genai'],
      date: '2025-04-28 15:41:23',
      author: 'John Smith',
      isLocked: true,
      isHighlighted: false,
      selectedFileName: undefined,
      fileInputId: 'upload-input-3',
      selectedFile: undefined
    },
    {
      id: 4,
      icon: 'smart_toy',
      title: 'Behavioral Pattern Detection',
      subtitle: 'Pattern Detection',
      tags: ['Creation In Progress', 'Automation', 'Genai'],
      date: '2025-04-28 15:12:06',
      author: 'Aarav Patel',
      isLocked: true,
      isHighlighted: false,
      selectedFileName: undefined,
      fileInputId: 'upload-input-4',
      selectedFile: undefined
    },
    {
      id: 5,
      icon: 'smart_toy',
      title: 'AI-Driven Reconciliation',
      subtitle: 'Reconciliator',
      tags: ['Creation In Progress', 'Automation', 'Genai'],
      date: '2025-04-17 10:23:34',
      author: 'Emily White',
      isLocked: true,
      isHighlighted: false,
      selectedFileName: undefined,
      fileInputId: 'upload-input-5',
      selectedFile: undefined
    },
    {
      id: 6,
      icon: 'smart_toy',
      title: 'Predictive Maintenance for CBS (outages, latency issues)',
      subtitle: 'Predictive Maintenance',
      tags: ['Creation In Progress', 'Automation', 'Genai'],
      date: '2025-03-01 19:37:18',
      author: 'Rohan Das',
      isLocked: true,
      isHighlighted: false,
      selectedFileName: undefined,
      fileInputId: 'upload-input-6',
      selectedFile: undefined
    },
    {
      id: 7,
      icon: 'smart_toy',
      title: 'Fraud & Cyber Risk Intelligence',
      subtitle: 'Risk Intelligence',
      tags: ['Pending Review', 'Genai'],
      date: '2025-06-01 10:00:00',
      author: 'Olivia Green',
      isLocked: false,
      isHighlighted: false,
      selectedFileName: undefined,
      fileInputId: 'upload-input-7',
      selectedFile: undefined
    },
    {
      id: 8,
      icon: 'smart_toy',
      title: 'Duplicate or Erroneous Payment Detection',
      subtitle: 'Duplicate or Erroneous Detection',
      tags: ['Approved', 'Automation'],
      date: '2025-06-02 11:30:00',
      author: 'Aditi Singh',
      isLocked: true,
      isHighlighted: false,
      selectedFileName: undefined,
      fileInputId: 'upload-input-8',
      selectedFile: undefined
    },
    {
      id: 9,
      icon: 'smart_toy',
      title: 'Intelligent FX Rate Anomaly Detection',
      subtitle: 'Intelligent FX Rate',
      tags: ['Development', 'AI Assisted'],
      date: '2025-06-03 14:15:00',
      author: 'David Brown',
      isLocked: false,
      isHighlighted: false,
      selectedFileName: undefined,
      fileInputId: 'upload-input-9',
      selectedFile: undefined
    }
  ];

  searchTerm: string = '';
  filteredCards: AgentCard[] = [];
  currentView: ViewMode = 'grid';
  showFilterDropdown: boolean = false;
  currentSortOrder: SortOrder = 'newFirst'; // Default sort order

  constructor(
    private snackbarService: SnackbarService, 
    private contributeService: ContributeExperienceService 
  ) { 
    this.onSearch(); // Initialize filteredCards, which will also sort them
  }

  toggleFilterDropdown(): void {
    this.showFilterDropdown = !this.showFilterDropdown;
  }

  applySort(order: SortOrder): void {
    this.currentSortOrder = order;
    this.sortCards();
    this.showFilterDropdown = false; // Close dropdown after selection
  }

  private sortCards(): void {
    if (!this.filteredCards) return;

    this.filteredCards.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();

      if (this.currentSortOrder === 'newFirst') {
        return dateB - dateA; // Newest first (descending time)
      } else {
        return dateA - dateB; // Oldest first (ascending time)
      }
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
    this.sortCards(); // Apply sorting after filtering
  }

  setView(viewType: ViewMode): void {
    this.currentView = viewType;
  }

  triggerFileInput(card: AgentCard): void {
    if (card.fileInputId) {
      const fileInput = document.getElementById(card.fileInputId) as HTMLInputElement;
      if (fileInput) {
        fileInput.click();
      }
    }
  }

  onFileSelected(event: Event, card: AgentCard): void {
    const element = event.target as HTMLInputElement;
    const fileList: FileList | null = element.files;
    if (fileList && fileList.length > 0) {
      const file = fileList[0];
      card.selectedFile = file;
      card.selectedFileName = file.name;
      
      // Immediately attempt to upload the file
      this.uploadFileForCard(card);

      element.value = ''; 
    } else {
      card.selectedFile = undefined;
      card.selectedFileName = undefined; 
    }
  }

  private uploadFileForCard(card: AgentCard): void {
    if (!card.selectedFile) {
      this.snackbarService.show('No file selected to upload.', 'warning');
      return;
    }

    this.snackbarService.show(`Uploading ${card.selectedFileName}...`, 'notice');

    this.contributeService.uploadPdf(card.selectedFile).subscribe({
      next: (response: FileUploadResponse) => {
        this.snackbarService.show(response.message || 'File uploaded successfully!', 'success');
        // Optionally clear file after successful upload
        // card.selectedFile = undefined;
        // card.selectedFileName = undefined;
      },
      error: (error: HttpErrorResponse | Error) => {
        let errorMessage = 'Upload failed. Please try again.';
        if (error instanceof Error) {
          // This could be the error from contributeService.handleError
          errorMessage = error.message;
        } else if (error.error && typeof error.error.message === 'string') {
           // If the server sends a JSON error with a message field
           errorMessage = error.error.message;
        } else if (typeof error.message === 'string') {
           errorMessage = error.message;
        }
        this.snackbarService.show(errorMessage, 'error');
        // Optionally clear file selection on error too
        // card.selectedFile = undefined;
        // card.selectedFileName = undefined;
      }
    });
  }
}
