import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './attendence.component.html',
  styleUrls: ['./attendence.component.scss']
})
export class AttendanceComponent {
  date: string = '';
  attendance: string = '';
  message: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  submitAttendance() {
    const athleteId = localStorage.getItem('selected_athlete_id');
    const token = localStorage.getItem('access_token');

    if (!athleteId || !token) {
      this.message = '❌ Athlete ID or token not found. Please login again.';
      return;
    }

    if (!this.date || !this.attendance) {
      this.message = '❌ Please fill in all fields.';
      return;
    }

    const payload = {
      athlete_id: Number(athleteId),
      date: this.date,
      attendence: this.attendance.toLowerCase()
    };

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.post<any>(
      'http://127.0.0.1:8802/api/accounts/athlete-attendence/',
      payload,
      { headers }
    ).subscribe({
      next: () => {
        this.message = '✅ Attendance submitted successfully.';
        setTimeout(() => this.router.navigate(['/login-dashboard']), 1000);
      },
      error: (err) => {
        console.error('Attendance submission error:', err);
        this.message = '❌ Submission failed. Please try again.';
      }
    });
  }
}
