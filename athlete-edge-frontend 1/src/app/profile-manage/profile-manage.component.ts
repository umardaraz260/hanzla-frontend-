import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile-manage',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile-manage.component.html',
  styleUrl: './profile-manage.component.scss'
})
export class ProfileManageComponent {

   constructor(public router: Router) {}

   navigateTo(path: string) {
    // console.log(path)
      this.router.navigate([`/${path}`]);
  }

}
