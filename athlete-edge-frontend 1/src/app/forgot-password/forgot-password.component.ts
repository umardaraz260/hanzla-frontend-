import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss'
})
export class ForgotPasswordComponent {
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  showPassword1 = false;
  showPassword2 = false;

  constructor(private http: HttpClient, private router: Router) {}

  navigateTo(path: string) {
    this.router.navigate([`/${path}`]);
  }

  onSubmit() {
    const payload = {
      email: this.email,
      password: this.password,
      confirmPassword: this.confirmPassword
    };

    this.http.post('http://127.0.0.1:8802/api/accounts/forget-password/', payload).subscribe({
      next: (res: any) => {
        alert('Password updated successfully!');
        this.router.navigate(['/login']);
      },
      error: (err: any) => {
        const message = err?.error?.message || err?.error?.meta_data?.message || 'Error updating password';
        alert(message);
      }
    });
  }
}
