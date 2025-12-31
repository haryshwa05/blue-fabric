import { Component } from '@angular/core';

@Component({
  selector: 'app-my-submissions',
  templateUrl: './my-submissions.component.html',
  styleUrls: ['./my-submissions.component.scss'],
  standalone: false
})
export class MySubmissionsComponent {
  view: 'list' | 'form' | 'detail' = 'list';
  selectedDbName = '';
  mockTables = ['CUSTOMERS', 'TRANSACTIONS', 'ACCOUNTS', 'LOAN_APPLICATIONS', 'AUDIT_LOGS', 'BRANCH_LOCATIONS'];

  selectDb(name: string) {
    this.selectedDbName = name;
    this.view = 'detail';
  }
}
