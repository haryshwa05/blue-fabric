import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ContributeExperienceRoutingModule } from './contribute-experience-routing.module';
import { ContributeExperienceComponent } from './contribute-experience.component';


@NgModule({
  declarations: [
    ContributeExperienceComponent
  ],
  imports: [
    CommonModule,
    ContributeExperienceRoutingModule,
    FormsModule
  ]
})
export class ContributeExperienceModule { }
