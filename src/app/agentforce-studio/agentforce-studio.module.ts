import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AgentforceStudioRoutingModule } from './agentforce-studio-routing.module';
import { AgentforceStudioComponent } from './agentforce-studio.component';

@NgModule({
  declarations: [
    AgentforceStudioComponent
  ],
  imports: [
    CommonModule,
    AgentforceStudioRoutingModule,
    FormsModule
  ]
})
export class AgentforceStudioModule { }
