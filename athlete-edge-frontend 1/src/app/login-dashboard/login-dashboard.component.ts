import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-login-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule],
  templateUrl: './login-dashboard.component.html',
  styleUrls: ['./login-dashboard.component.scss']
})
export class LoginDashboardComponent implements OnInit {
  athleteName: string = 'Athlete';
  postureScore: number | null = null;
  formQuality: number | null = null;
  wristAngle: number | null = null;
  attendence: number | null = null;
  currentAthleteId: string | null = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const athleteIdFromQuery = params['athlete_id'];
      const storedAthleteId = localStorage.getItem('selected_athlete_id');

      if (athleteIdFromQuery) {
        this.currentAthleteId = athleteIdFromQuery;
        localStorage.setItem('selected_athlete_id', athleteIdFromQuery); // Update storage
        this.fetchAthleteData(athleteIdFromQuery);
      } else if (storedAthleteId) {
        this.currentAthleteId = storedAthleteId;
        this.fetchAthleteData(storedAthleteId);
      } else {
        console.warn("Athlete ID not found in URL or localStorage.");
      }
    });
  }

  fetchAthleteData(athleteId: string) {
    const token = localStorage.getItem('access_token');
    if (!token) {
      console.error("Access token not found. User is not authenticated.");
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    const apiUrl = `http://127.0.0.1:8802/api/accounts/get-athlete/?athlete_id=${athleteId}`;

    this.http.get<any>(apiUrl, { headers }).subscribe({
      next: (res) => {
        const data = res?.data?.data;
        if (data) {
          this.athleteName = data.name || 'Athlete';
          this.postureScore = data.posture_score;
          this.formQuality = data.form_quality;
          this.wristAngle = data.final_wrist_angle;
          this.attendence = data.total_present_attendance;
        }
      },
      error: (err) => {
        console.error('Error fetching athlete data:', err);
      }
    });
  }

  navigateTo(path: string) {
    this.router.navigate([`/${path}`]);
  }
}
