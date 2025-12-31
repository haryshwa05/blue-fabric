import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContributeExperienceComponent } from './contribute-experience.component';

const routes: Routes = [
  { path: '', component: ContributeExperienceComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ContributeExperienceRoutingModule { }
