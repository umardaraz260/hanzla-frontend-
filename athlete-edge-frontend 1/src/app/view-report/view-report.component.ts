import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-view-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-report.component.html',
  styleUrls: ['./view-report.component.scss']
})
export class ViewReportComponent implements OnInit {
  athleteName = 'Athlete';
  postureScore: number | null = null;
  formQuality: number | null = null;
  wristAngle: number | null = null;
  attendence: number | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const token = localStorage.getItem('access_token');
    const athleteId = localStorage.getItem('selected_athlete_id');

    if (token && athleteId) {
      const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
      const apiUrl = `http://127.0.0.1:8802/api/accounts/get-athlete/?athlete_id=${athleteId}`;

      this.http.get<any>(apiUrl, { headers }).subscribe({
        next: (res) => {
          const data = res?.data?.data;
          if (data) {
            this.athleteName = data.name;
            this.postureScore = data.posture_score;
            this.formQuality = data.form_quality;
            this.wristAngle = data.final_wrist_angle;
            this.attendence = data.total_present_attendance;
          }
        },
        error: (err) => console.error('Report fetch failed:', err)
      });
    }
  }
}
