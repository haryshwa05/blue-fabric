import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AgentCard, ViewMode, SortOrder } from './agent-force-studio.model'; // Import definitions

@Component({
  selector: 'app-agentforce-studio',
  templateUrl: './agentforce-studio.component.html',
  styleUrls: ['./agentforce-studio.component.scss'],
  standalone: false,
})
export class AgentforceStudioComponent {
  agentCards: AgentCard[] = [
    {
      id: 1,
      icon: 'smart_toy', // Using Material Symbol 'smart_toy' as placeholder
      title: 'Suspicious Transaction Monitoring (AML)',
      subtitle: 'Suspicious Transaction',
      tags: ['Creation In Progress', 'Automation', 'Genai'],
      date: '2025-05-23 16:30:52',
      author: 'Priya Sharma',
      isLocked: true,
      isHighlighted: false,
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
      isHighlighted: true, // This card will be highlighted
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
    },
    {
      id: 9,
      icon: 'smart_toy',
      title: 'Anomalies Dashboard',
      subtitle: 'Intelligent FX Rate',
      tags: ['Development', 'AI Assisted'],
      date: '2025-06-03 14:15:00',
      author: 'David Brown',
      isLocked: false,
      isHighlighted: false,
    }
  ];

  searchTerm: string = '';
  filteredCards: AgentCard[] = [];
  currentView: ViewMode = 'grid';
  showFilterDropdown: boolean = false;
  currentSortOrder: SortOrder = 'newFirst'; // Default sort order

  constructor(private router: Router) { 
    this.onSearch(); // Initialize filteredCards, which will also sort them
  }

  navigateToAdminPanel(card: AgentCard): void {
    console.log('Navigate to admin panel for card:', card);
    this.router.navigate(['/admin-panel', card.title]);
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
}
