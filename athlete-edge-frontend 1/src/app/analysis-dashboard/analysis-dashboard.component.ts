import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-analysis-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './analysis-dashboard.component.html',
  styleUrl: './analysis-dashboard.component.scss'
})
export class AnalysisDashboardComponent implements OnInit {
  userName: string = '';
  userEmail: string = '';

  constructor(public router: Router) {}

  ngOnInit() {
    // Get user info from localStorage
    if (typeof window !== 'undefined' && window.localStorage) {
      this.userName = localStorage.getItem('user_name') || 'User';
      this.userEmail = localStorage.getItem('user_email') || '';
    } else {
      this.userName = 'User';
      this.userEmail = '';
    }
  }

  navigateTo(path: string) {
    console.log('Navigating to:', path); // Debug log
    try {
      this.router.navigate([`/${path}`]).then(
        (success) => {
          console.log('Navigation success:', success);
        },
        (error) => {
          console.error('Navigation failed:', error);
        }
      );
    } catch (error) {
      console.error('Navigation error:', error);
    }
  }

  logout() {
    // Clear user data
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user_name');
      localStorage.removeItem('user_email');
    }
    
    // Navigate to login
    this.router.navigate(['/login']);
  }
}
