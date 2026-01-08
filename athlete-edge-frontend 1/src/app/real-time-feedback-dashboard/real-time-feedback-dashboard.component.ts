import { Component, OnInit, Inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-real-time-feedback-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './real-time-feedback-dashboard.component.html',
  styleUrls: ['./real-time-feedback-dashboard.component.scss']
})
export class RealTimeFeedbackDashboardComponent implements OnInit {
  videoUrl: string | null = null;
  athleteId: string | null = null;
  postureScore: number | null = null;
  formQuality: number | null = null;
  wristAngle: number | null = null;
  
  // Make Math available in template
  Math = Math;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const path = localStorage.getItem('uploaded_video_url');
      const id = localStorage.getItem('selected_athlete_id');

      if (path) {
        this.videoUrl = `http://127.0.0.1:8802${path}`;
      } else {
        console.warn('No video path found in localStorage');
      }

      if (id) {
        this.athleteId = id;
      }
    }
  }

  onVideoPlay() {
    this.sendPredictionRequest();
  }

  sendPredictionRequest() {
    const athleteId = localStorage.getItem('athlete_id') || '1';
    const token = localStorage.getItem('access_token');
    const videoPath = localStorage.getItem('uploaded_video_url');

    if (!token) {
      console.warn('Missing access_token');
      return;
    }

    if (!videoPath) {
      console.warn('No video uploaded for analysis');
      return;
    }

    console.log('🏏 Starting REAL batsman video analysis...');
    console.log('📊 Using athlete ID:', athleteId);
    console.log('📹 Video path:', videoPath);
    console.log('🔍 Analysis will use actual video content, not synthetic data');
    
    // Show loading state
    this.postureScore = null;
    this.formQuality = null;
    this.wristAngle = null;
    
    // Get the actual video file from the server path
    const videoFileName = videoPath.split('/').pop(); // Extract filename from path
    
    if (!videoFileName) {
      console.error('Could not extract video filename from path');
      return;
    }

    // Fetch the video file from server and send for analysis
    fetch(`http://127.0.0.1:8802${videoPath}`)
      .then(response => response.blob())
      .then(videoBlob => {
        const formData = new FormData();
        formData.append('video_url', videoBlob, videoFileName);
        formData.append('athlete_id', athleteId);

        const headers = new HttpHeaders({
          Authorization: `Bearer ${token}`
        });

        console.log('📤 Sending uploaded video for REAL analysis...');
        console.log('⏳ Processing actual video content...');
        
        this.http.post<any>('http://127.0.0.1:8802/api/accounts/predict-from-video/', formData, { headers })
          .subscribe({
            next: (res) => {
              console.log('✅ REAL batsman analysis response:', res);
              const data = res?.data;
              
              // Real analysis data from actual video
              this.postureScore = data?.posture_score ?? null;
              this.formQuality = data?.form_quality ?? null;
              this.wristAngle = data?.final_wrist_angle ?? null;
              
              console.log('🎯 Shot detected:', data?.final_prediction);
              console.log('📊 Confidence:', data?.confidence);
              console.log('🔍 Motion analysis:', data?.motion_analysis);
              console.log('🔬 Analysis type:', data?.analysis_type);
              console.log('📈 Real video analysis complete - NO synthetic data!');
              
              // Log all the real metrics
              console.log('📊 Real Analysis Results:');
              console.log('   - Posture Score:', this.postureScore + '%');
              console.log('   - Form Quality:', this.formQuality + '%');
              console.log('   - Wrist Angle:', this.wristAngle + '°');
              console.log('   - Average Speed:', data?.average_speed);
              console.log('   - Max Speed:', data?.max_speed);
              console.log('   - Frames Processed:', data?.total_frames_processed);
              console.log('   - Motion Frames:', data?.frames_with_wrist_data);
            },
            error: (err) => {
              console.error('❌ Real analysis API error:', err);
              
              // Fallback to show some indication of error
              this.postureScore = 0;
              this.formQuality = 0;
              this.wristAngle = 0;
            }
          });
      })
      .catch(error => {
        console.error('❌ Error fetching video file:', error);
        
        // Fallback to show error state
        this.postureScore = 0;
        this.formQuality = 0;
        this.wristAngle = 0;
      });
  }
}
