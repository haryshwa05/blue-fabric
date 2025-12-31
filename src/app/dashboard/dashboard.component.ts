import { Component, ViewChild, ElementRef, OnInit, Renderer2, HostListener } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { Message, MessageSide, Card } from './dashboard.model';
import { SubHeaderService } from '../core/services/sub-header.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  @ViewChild('msgerInput') msgerInputRef!: ElementRef<HTMLInputElement>;
  @ViewChild('msgerChat') msgerChatRef!: ElementRef<HTMLElement>;

  private readonly BOT_IMG = "assets/png.png";
  private readonly PERSON_IMG = "assets/profile.jfif";
  private readonly BOT_NAME = "PNG Central Bank";
  private readonly PERSON_NAME = "Karthik";

  messages: Message[] = [];
  isBotTyping: boolean = false;
  private typingTimeout: any;
  private currentBotMessage: Message | null = null;
  
  showChatView = false;
  cards: Card[] = [
    {
      id: '1',
      icon: 'smart_toy',
      title: 'Flexcube CBS Assist',
      subtitle: 'A smart support system for Flexcube users.',
      tags: ['Development', 'AI Assisted'],
      date: '2025-06-03 14:15:00',
      author: 'David Brown',
      isLocked: false,
      imageUrl: 'assets/oracle.png'
    },
    {
      id: '2',
      icon: 'storage',
      title: 'Tableau BI Insights Hub',
      subtitle: 'A central resource for Tableau.',
      tags: ['Documentation', 'Internal'],
      date: '2025-06-03 14:15:00',
      author: 'Admin',
      isLocked: true,
      imageUrl: 'assets/tableau.png'
    },
    {
      id: '3',
      icon: 'bar_chart',
      title: 'TestSigma HelpBot',
      subtitle: 'On-demand testing support',
      tags: ['Analytics', 'Sales', 'Tableau'],
      date: '2025-06-03 14:15:00',
      author: 'Emily White',
      isLocked: false,
      imageUrl: 'assets/test-sigma.png'
    },
    {
      id: '4',
      icon: 'model_training',
      title: 'DMS Support',
      subtitle: 'Simplified document management assistance.',
      tags: ['Testing', 'Automation'],
      date: '2025-06-03 14:15:00',
      author: 'John Smith',
      isLocked: false,
      imageUrl: 'assets/docs-vault.png'
    },
    {
      id: '5',
      icon: 'database',
      title: 'Interface Navigator',
      subtitle: 'Guide for effortless interface navigation',
      tags: ['Database', 'Migration'],
      date: '2025-06-03 14:15:00',
      author: 'Sophia Loren',
      isLocked: false,
      imageUrl: 'assets/api.png'
    },
  ];

  filteredCards: Card[] = [];
  sortOrder: 'asc' | 'desc' = 'asc';
  searchTerm: string = '';
  currentView: 'grid' | 'list' = 'grid';
  showFilterDropdown: boolean = false;
  selectedCardForChat: any = null;
  showDataSourceDropdown: boolean = false;
  selectedDataSource: string = '';

  constructor(
    private dashboardService: DashboardService,
    private subHeaderService: SubHeaderService
    ) {}

  ngOnInit(): void {
    this.filteredCards = [...this.cards];
    this.applySort(this.sortOrder);
  }

  openChatView(card: any): void {
    this.selectedCardForChat = card;
    this.showChatView = true;
    this.subHeaderService.updatePageTitle(`Knowledge Nest > ${card.title}`);
    this.messages = [];
    this.addMessage(this.BOT_NAME, this.BOT_IMG, 'left', `Hello, how can I assist you today regarding "${card.title}"?`, false);
  }

  toggleFilterDropdown(): void {
    this.showFilterDropdown = !this.showFilterDropdown;
  }

  toggleDataSourceDropdown(): void {
    this.showDataSourceDropdown = !this.showDataSourceDropdown;
  }

  selectDataSource(source: string): void {
    this.selectedDataSource = source;
    this.showDataSourceDropdown = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.data-source-dropdown-container')) {
      this.showDataSourceDropdown = false;
    }
  }

  applySort(order: 'asc' | 'desc'): void {
    this.sortOrder = order;
    const sortMultiplier = order === 'asc' ? 1 : -1;

    this.filteredCards.sort((a, b) => {
      return (new Date(a.date).getTime() - new Date(b.date).getTime()) * sortMultiplier;
    });
    
    this.onSearch(); 
    this.showFilterDropdown = false;
  }

  onSearch(): void {
    const searchTermLower = this.searchTerm.toLowerCase();
    if (!searchTermLower) {
      this.filteredCards = [...this.cards];
    } else {
      this.filteredCards = this.cards.filter(card => 
        card.title.toLowerCase().includes(searchTermLower) ||
        card.subtitle.toLowerCase().includes(searchTermLower) ||
        (card.tags && card.tags.some((tag: string) => tag.toLowerCase().includes(searchTermLower)))
      );
    }
  }

  setView(view: 'grid' | 'list'): void {
    this.currentView = view;
  }

  goBackToGridView(): void {
    this.showChatView = false;
    this.selectedCardForChat = null; 
    this.subHeaderService.updatePageTitle('Knowledge Nest');
    this.messages = [];
    if (this.isBotTyping) {
      clearTimeout(this.typingTimeout);
      this.isBotTyping = false;
    }
  }

  handleSendOrStop(): void {
    if (this.isBotTyping) {
      clearTimeout(this.typingTimeout);
      this.isBotTyping = false;
      if (this.currentBotMessage) {
        this.currentBotMessage.actions = { liked: false, disliked: false, canRefresh: true };
        this.currentBotMessage = null;
      }
    } else {
      this.sendMessage();
    }
  }

  sendMessage(): void {
    const msgText = this.msgerInputRef.nativeElement.value.trim();
    if (!msgText) {
      return;
    }

    this.addMessage(this.PERSON_NAME, this.PERSON_IMG, 'right', msgText, false);
    this.msgerInputRef.nativeElement.value = '';

    const botMessage = this.addMessage(this.BOT_NAME, this.BOT_IMG, 'left', '', true);
    this.isBotTyping = true;
    this.currentBotMessage = botMessage;

    this.dashboardService.sendMessageToWebhook(msgText).subscribe({
      next: (botReply) => {
        botMessage.isLoading = false;
        this.typewriterEffect(botMessage, botReply);
      },
      error: (err) => {
        console.error('Error from webhook:', err);
        botMessage.text = "Sorry, I'm having trouble connecting right now.";
        botMessage.isLoading = false;
        this.isBotTyping = false;
        this.scrollToBottom();
      }
    });
  }

  private typewriterEffect(message: Message, textToType: string, index = 0): void {
    if (index === 0) {
      message.text = '';
      textToType = textToType.replace(/【.*?】/g, '');
    }

    if (index < textToType.length) {
      message.text += textToType.charAt(index);
      this.scrollToBottom();
      this.typingTimeout = setTimeout(() => this.typewriterEffect(message, textToType, index + 1), 30);
    } else {
      message.actions = { liked: false, disliked: false, canRefresh: true };
      this.isBotTyping = false;
      this.currentBotMessage = null;
      this.scrollToBottom();
    }
  }

  private addMessage(name: string, img: string, side: MessageSide, text: string, isLoading: boolean): Message {
    const message: Message = {
      name,
      img,
      side,
      text,
      isLoading,
      timestamp: this.formatDate(new Date()),
    };
    this.messages.push(message);
    this.scrollToBottom();
    return message;
  }

  private scrollToBottom(): void {
    setTimeout(() => {
        if (this.msgerChatRef) {
            this.msgerChatRef.nativeElement.scrollTop = this.msgerChatRef.nativeElement.scrollHeight;
        }
    });
  }

  private formatDate(date: Date): string {
    const h = "0" + date.getHours();
    const m = "0" + date.getMinutes();
    return `${h.slice(-2)}:${m.slice(-2)}`;
  }

  handleLike(message: Message): void {
    if(message.actions) {
      message.actions.liked = !message.actions.liked;
      if (message.actions.liked) {
        message.actions.disliked = false;
      }
    }
  }

  handleDislike(message: Message): void {
    if(message.actions) {
      message.actions.disliked = !message.actions.disliked;
      if (message.actions.disliked) {
        message.actions.liked = false;
      }
    }
  }

  handleRefresh(message: Message): void {
    // Re-send the message to the webhook
    // For now, let's just simulate a new response
    if(message.actions && message.actions.canRefresh) {
        if(this.isBotTyping) {
          clearTimeout(this.typingTimeout);
        }
        const originalUserMessage = this.messages[this.messages.indexOf(message) - 1].text;
        message.isLoading = true;
        message.text = '';
        this.currentBotMessage = message;

        this.dashboardService.sendMessageToWebhook(originalUserMessage).subscribe({
            next: (botReply) => {
              message.isLoading = false;
              this.isBotTyping = true;
              this.typewriterEffect(message, botReply);
            },
            error: (err) => {
              console.error('Error from webhook:', err);
              message.text = "Sorry, I'm having trouble connecting right now.";
              message.isLoading = false;
              this.isBotTyping = false;
              this.scrollToBottom();
            }
          });
    }
  }

  handleCopy(message: Message): void {
    navigator.clipboard.writeText(message.text);
  }
}