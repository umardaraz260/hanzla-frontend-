import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../service/auth.service';

@Component({
  selector: 'app-signup-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './signup-page.component.html',
  styleUrls: ['./signup-page.component.scss']
})
export class SignupPageComponent {
  showPassword = false;
  showConfirmPassword = false;

  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  
  errorMessage = '';
  successMessage = '';

  constructor(private router: Router, private auth: AuthService) {}

  toggleField(field: 'password' | 'confirm') {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

  navigateTo(path: string) {
    this.router.navigate([`/${path}`]);
  }

  onSubmit() {
    // Reset messages
    this.errorMessage = '';
    this.successMessage = '';

    // Validation
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters long';
      return;
    }

    const payload = {
      username: this.username,
      email: this.email,
      password: this.password,
      confirmPassword: this.confirmPassword
    };

    console.log('Attempting signup with:', { username: this.username, email: this.email });

    this.auth.registerUser(payload).subscribe({
      next: (res: any) => {
        console.log('Signup success:', res);
        this.successMessage = 'Account created successfully! Redirecting to login...';
        
        // Redirect to login after 2 seconds
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err: any) => {
        console.error('Signup failed:', err);
        
        // Extract error message from backend response
        const backendMessage = err?.error?.meta_data?.message || 
                              err?.error?.message || 
                              err?.error?.detail ||
                              'Signup failed. Please try again.';

        this.errorMessage = backendMessage;
      }
    });
  }
}