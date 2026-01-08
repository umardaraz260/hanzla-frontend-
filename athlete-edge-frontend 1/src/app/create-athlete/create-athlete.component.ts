import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-athlete',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-athlete.component.html',
  styleUrls: ['./create-athlete.component.scss']
})
export class CreateAthleteComponent {
  firstName = '';
  lastName = '';
  dob = '';
  gender = '';
  role = '';
  message = '';
  error = '';

  constructor(private http: HttpClient, private router: Router) {}

  submit() {
    const rawToken = localStorage.getItem('access_token');
    const token = rawToken ? rawToken.trim() : null;

    console.log('Access Token:', token);

    if (!token) {
      this.error = 'Authentication required. Please log in.';
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    const payload = {
      first_name: this.firstName,
      last_name: this.lastName,
      date_of_birth: this.dob,
      gender: this.gender,
      role: this.role
    };

    this.http.post('http://127.0.0.1:8802/api/accounts/create-athlete/', payload, { headers }).subscribe({
      next: (res: any) => {
        this.message = 'Athlete created successfully!';
        this.error = '';

        // Navigate to athlete-data screen after success
        this.router.navigate(['/athlete-data']);
      },
      error: (err) => {
        console.error('API error:', err);
        this.error = err.error?.detail || 'Failed to create athlete.';
        this.message = '';
      }
    });
  }
}
