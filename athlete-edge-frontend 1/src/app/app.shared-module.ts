import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

 // Import FooterComponent

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
   
  ],
  exports: [
    CommonModule,
    RouterModule,
  
  ],
})
export class AppSharedModule {}