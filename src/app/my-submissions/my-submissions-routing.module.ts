import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MySubmissionsComponent } from './my-submissions.component';

const routes: Routes = [
  { path: '', component: MySubmissionsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MySubmissionsRoutingModule { }
