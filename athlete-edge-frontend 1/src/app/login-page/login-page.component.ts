import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  showPassword: boolean = false;

  constructor(private http: HttpClient, private router: Router) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  navigateTo(path: string) {
    this.router.navigate([`/${path}`]);
  }

  login() {
    const payload = {
      email: this.email,
      password: this.password
    };

    console.log('Attempting login with:', { email: this.email });

    this.http.post<any>('http://127.0.0.1:8802/api/accounts/login/', payload).subscribe({
      next: (res) => {
        console.log('Login response:', res);
        
        const access = res.data?.data?.access || res.data?.access;
        const refresh = res.data?.data?.refresh || res.data?.refresh;

        if (access && refresh) {
          if (typeof window !== 'undefined' && window.localStorage) {
            localStorage.setItem('access_token', access);
            localStorage.setItem('refresh_token', refresh);
            
            // Store user email for display
            localStorage.setItem('user_email', this.email);
            
            // Try to extract name from email or set default
            const displayName = this.email.split('@')[0];
            localStorage.setItem('user_name', displayName);
          }
          
          console.log('Login successful, stored tokens and user info');
          this.router.navigate(['/analysis-dashboard']);
        } else {
          console.error('Tokens not found in response:', res);
          this.errorMessage = 'Login failed: Tokens not received.';
        }
      },
      error: (err) => {
        console.error('Login error:', err);
        this.errorMessage = err.error?.detail || err.error?.message || 'Invalid credentials. Please try again.';
      }
    });
  }

  onSubmit() {
    this.login();
  }
}
