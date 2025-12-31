import { Component, OnInit, OnDestroy } from '@angular/core';
import { SidebarLink } from './sidebar.model';
import { SidebarService } from './sidebar.service';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SidebarStateService } from '../../core/sidebar-state.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sidebar',
  standalone: false, // Ensure component is not standalone
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit, OnDestroy {
  isExpanded = true; // Sidebar is expanded by default
  sidebarLinks: SidebarLink[] = [];
  private sidebarStateSubscription: Subscription;

  constructor(
    private sidebarService: SidebarService, 
    private router: Router,
    private sidebarStateService: SidebarStateService // Inject service
  ) {
    this.sidebarStateSubscription = this.sidebarStateService.isExpanded$.subscribe(
      isExpanded => this.isExpanded = isExpanded
    );
  }

  ngOnInit(): void {
    this.sidebarLinks = this.sidebarService.getSidebarLinks();
    this.isExpanded = this.sidebarStateService.getState(); // Get initial state

    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.updateActiveLink(event.urlAfterRedirects);
    });
    // Set initial active link based on current route
    this.updateActiveLink(this.router.url);
  }

  updateActiveLink(currentUrl: string): void {
    this.sidebarLinks.forEach(link => {
      link.isActive = link.path ? currentUrl.includes(link.path) : false;
    });
  }

  selectLink(selectedLink: SidebarLink): void {
    this.sidebarLinks.forEach(link => link.isActive = false);
    selectedLink.isActive = true;
    if (selectedLink.path) {
      this.router.navigate([selectedLink.path]);
    }
    // Optionally, if you want the sidebar to close on link selection on mobile/small screens:
    // if (window.innerWidth < 768 && selectedLink.path) { // Example breakpoint
    //   this.sidebarStateService.toggleSidebar(); 
    // }
  }

  ngOnDestroy(): void {
    if (this.sidebarStateSubscription) {
      this.sidebarStateSubscription.unsubscribe();
    }
  }
}
