// athlete-data.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AuthService } from '../service/auth.service';

@Component({
  selector: 'app-athlete-data',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './athlete-data.component.html',
  styleUrls: ['./athlete-data.component.scss']
})
export class AthleteDataComponent implements OnInit {
  totalAthletes: number = 0;
  averageAttendance: number = 0;
  athletes: any[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(private http: HttpClient, private router: Router, private service: AuthService) {}

  ngOnInit() {
    // Set default values first to prevent template errors
    this.athletes = [];
    this.totalAthletes = 0;
    this.averageAttendance = 0;
    
    this.fetchData();
  }

  fetchData() {
    this.loading = true;
    this.error = '';
    
    this.service.getAthleteData().subscribe({
      next: (res: any) => {
        this.loading = false;
        console.log('API Response:', res);
        
        const responseData = res?.data?.data || res?.data;
        this.athletes = responseData?.athletes || [];
        this.totalAthletes = responseData?.total_athletes || 0;
        this.averageAttendance = responseData?.average_attendance || 0;
      },
      error: (err: any) => {
        this.loading = false;
        console.error('Error fetching athlete data:', err);
        this.error = 'Failed to load athlete data. Please try again.';
        
        // Set default values to prevent errors
        this.athletes = [];
        this.totalAthletes = 0;
        this.averageAttendance = 0;
      }
    });
  }

  goToDashboard(athleteId: number) {
    this.router.navigate(['/login-dashboard'], {
      queryParams: { athlete_id: athleteId }
    });
  }

  previous() {
    // Pagination logic if needed
  }

  next() {
    // Pagination logic if needed
  }

  navigate(path: string) {
    console.log('Attempting to navigate to:', path);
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
}
