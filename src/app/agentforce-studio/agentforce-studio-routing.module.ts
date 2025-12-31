import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgentforceStudioComponent } from './agentforce-studio.component';

const routes: Routes = [
  { path: '', component: AgentforceStudioComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AgentforceStudioRoutingModule { }
