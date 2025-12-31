import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadChildren: () => import('./authentication/login-page/login-page.module').then(m => m.LoginPageModule),
    data: { title: 'Login' }
  },
  { 
    path: 'dashboard', 
    loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
    canActivate: [AuthGuard],
    data: { title: 'Knowledge Nest' }
  },
  { 
    path: 'agentforce-studio', 
    loadChildren: () => import('./agentforce-studio/agentforce-studio.module').then(m => m.AgentforceStudioModule),
    canActivate: [AuthGuard],
    data: { title: 'Agentforce Studio' }
  },
  { 
    path: 'contribute-experience', 
    loadChildren: () => import('./contribute-experience/contribute-experience.module').then(m => m.ContributeExperienceModule),
    canActivate: [AuthGuard],
    data: { title: 'Contribute Experience' } 
  },
  { 
    path: 'my-submissions', 
    loadChildren: () => import('./my-submissions/my-submissions.module').then(m => m.MySubmissionsModule),
    canActivate: [AuthGuard],
    data: { title: 'My Submissions' } 
  },
  { 
    path: 'usage-analytics', 
    loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule), 
    canActivate: [AuthGuard],
    data: { title: 'Usage Analytics' } 
  },
  { 
    path: 'tools', 
    loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule), 
    canActivate: [AuthGuard],
    data: { title: 'Tools' } 
  },
  { 
    path: 'settings', 
    loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule), 
    canActivate: [AuthGuard],
    data: { title: 'Settings' } 
  },
  { 
    path: 'support', 
    loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule), 
    canActivate: [AuthGuard],
    data: { title: 'Support' } 
  },
  {
    path: 'admin-panel',
    loadChildren: () => import('./admin-panel/admin-panel.module').then(m => m.AdminPanelModule),
    canActivate: [AuthGuard]
  }
];
