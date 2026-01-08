import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface UserInfo {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  username: string;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent implements OnInit {
  userInfo: UserInfo | null = null;
  displayName: string = '';
  email: string = '';
  loading: boolean = false;
  error: string = '';
  success: string = '';

  constructor(public router: Router, private http: HttpClient) {}

  ngOnInit() {
    console.log('Settings component initialized');
    if (typeof window !== 'undefined' && window.localStorage) {
      console.log('Access token:', localStorage.getItem('access_token') ? 'Present' : 'Missing');
      console.log('User email:', localStorage.getItem('user_email'));
      console.log('User name:', localStorage.getItem('user_name'));
    }
    
    this.fetchUserInfo();
  }

  fetchUserInfo() {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    
    const token = localStorage.getItem('access_token');
    if (!token) {
      console.log('No token found, using fallback user info');
      this.setFallbackUserInfo();
      return;
    }

    this.loading = true;
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    // Try to get user info from backend
    this.http.get<any>('http://127.0.0.1:8802/api/accounts/user-info/', { headers }).subscribe({
      next: (response) => {
        this.loading = false;
        console.log('User info response:', response);
        
        const userData = response.data || response;
        this.userInfo = userData;
        this.displayName = `${userData?.first_name || ''} ${userData?.last_name || ''}`.trim() || userData?.username || '';
        this.email = userData?.email || '';
        
        // Store in localStorage for future use
        localStorage.setItem('user_email', this.email);
        localStorage.setItem('user_name', this.displayName);
      },
      error: (err) => {
        this.loading = false;
        console.error('Failed to fetch user info:', err);
        
        // Fallback: try to get info from localStorage
        this.setFallbackUserInfo();
      }
    });
  }

  setFallbackUserInfo() {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    
    // Try to get user info from localStorage
    const storedEmail = localStorage.getItem('user_email');
    const storedName = localStorage.getItem('user_name');
    
    if (storedEmail) {
      this.email = storedEmail;
      this.displayName = storedName || storedEmail.split('@')[0];
    } else {
      // Set default values based on what we might have
      this.email = 'user@example.com';
      this.displayName = 'User';
    }
    
    console.log('Using fallback user info:', { email: this.email, name: this.displayName });
  }

  saveChanges() {
    if (!this.displayName.trim() || !this.email.trim()) {
      this.error = 'Please fill in all required fields';
      return;
    }

    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }

    const token = localStorage.getItem('access_token');
    if (!token) {
      // If no token, just save locally
      localStorage.setItem('user_email', this.email);
      localStorage.setItem('user_name', this.displayName);
      this.success = 'Changes saved locally!';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    const nameParts = this.displayName.trim().split(' ');
    const updateData = {
      first_name: nameParts[0] || '',
      last_name: nameParts.slice(1).join(' ') || '',
      email: this.email.trim()
    };

    console.log('Sending update data:', updateData);

    this.http.put<any>('http://127.0.0.1:8802/api/accounts/update-profile/', updateData, { headers }).subscribe({
      next: (response) => {
        this.loading = false;
        console.log('Update response:', response);
        this.success = 'Profile updated successfully!';
        
        // Update localStorage
        localStorage.setItem('user_email', this.email);
        localStorage.setItem('user_name', this.displayName);
      },
      error: (err) => {
        this.loading = false;
        console.error('Failed to update profile:', err);
        
        // Still save locally as fallback
        localStorage.setItem('user_email', this.email);
        localStorage.setItem('user_name', this.displayName);
        this.success = 'Changes saved locally!';
        
        // Show a less alarming message
        if (err.status === 401) {
          this.error = 'Session expired. Changes saved locally.';
        } else {
          this.error = 'Server update failed, but changes saved locally.';
        }
      }
    });
  }

  navigateTo(path: string) {
    console.log('Navigating to:', path);
    if (path === 'settings') {
      path = 'analysis-dashboard'; // Redirect to dashboard instead
    }
    this.router.navigate([`/${path}`]);
  }
}
