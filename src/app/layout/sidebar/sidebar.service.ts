import { Injectable } from '@angular/core';
import { SidebarLink } from './sidebar.model';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {

  constructor() { }

  getSidebarLinks(): SidebarLink[] {
    return [
      { text: 'Agentforce Studio', path: '/agentforce-studio', isActive: false, iconName: 'space_dashboard' },
      { text: 'Knowledge Nest', path: '/dashboard', isActive: true, iconName: 'flare' },
      { text: 'Contribute Experience', path: '/contribute-experience', isActive: false, iconName: 'frame_source' },
      { text: 'My Submissions', path: '/my-submissions', isActive: false, iconName: 'task' },
      { text: 'Usage Analytics', path: '/usage-analytics', isActive: false, iconName: 'analytics' },
      { text: 'Tools', path: '/tools', isActive: false, iconName: 'construction' },
      { text: 'Settings', path: '/settings', isActive: false, iconName: 'settings' },
      { text: 'Support', path: '/support', isActive: false, iconName: 'contact_support' }
    ];
  }
}
