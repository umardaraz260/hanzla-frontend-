import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-help-support',
  standalone: true,
     imports: [CommonModule, RouterModule],
  templateUrl: './help-support.component.html',
  styleUrl: './help-support.component.scss'
})
export class HelpSupportComponent {

  constructor(public router: Router) {}
  
     navigateTo(path: string) {
      // console.log(path)
        this.router.navigate([`/${path}`]);
    }

}
