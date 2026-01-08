import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-upload-video',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './upload-video.component.html',
  styleUrls: ['./upload-video.component.scss']
})
export class UploadVideoComponent {
  selectedFile: File | null = null;
  errorMessage: string = '';

  constructor(private router: Router, private http: HttpClient) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.errorMessage = '';
      console.log('Selected file:', file);
    }
  }

  submit() {
    if (!this.selectedFile) {
      this.errorMessage = 'Please select a file before submitting.';
      return;
    }

    const accessToken = localStorage.getItem('access_token');
    const athleteId = localStorage.getItem('selected_athlete_id');  // 👈 get athlete_id

    if (!accessToken) {
      this.errorMessage = 'You must be logged in to upload a video.';
      return;
    }

    if (!athleteId) {
      this.errorMessage = 'Athlete ID not found in local storage.';
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${accessToken}`
    });

    const formData = new FormData();
    formData.append('video', this.selectedFile!);
    formData.append('athlete', athleteId);  // 👈 append athlete ID as 'athlete'

    this.http.post<any>(
      'http://127.0.0.1:8802/api/accounts/upload-video/',
      formData,
      { headers }
    ).subscribe({
      next: (response) => {
        const message = response?.meta_data?.message || 'Upload successful.';
        this.errorMessage = message;

        if (response?.data?.video) {
          localStorage.setItem('uploaded_video_url', response.data.video);
          this.router.navigate(['/realtime-feedback']);
        } else {
          this.errorMessage = 'Upload succeeded but no video URL returned.';
        }
      },
      error: (err) => {
        console.error('Upload failed:', err);
        this.errorMessage = err?.error?.meta_data?.message || 'Video upload failed.';
      }
    });
  }

  navigateToDashboard() {
    this.router.navigate(['/analysis-dashboard']);
  }
}
