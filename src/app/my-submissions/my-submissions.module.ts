import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MySubmissionsRoutingModule } from './my-submissions-routing.module';
import { MySubmissionsComponent } from './my-submissions.component';


@NgModule({
  declarations: [
    MySubmissionsComponent
  ],
  imports: [
    CommonModule,
    MySubmissionsRoutingModule,
    FormsModule
  ]
})
export class MySubmissionsModule { }
