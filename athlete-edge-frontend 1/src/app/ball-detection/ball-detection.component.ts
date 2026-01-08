import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface DetectionResult {
  class: string;
  confidence: number;
  bbox: number[];
}

interface DetectionResponse {
  detections: DetectionResult[];
  output_image_url?: string;
  total_detected_frames?: number;
  frames?: string[];
}

@Component({
  selector: 'app-ball-detection',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './ball-detection.component.html',
  styleUrls: ['./ball-detection.component.scss']
})
export class BallDetectionComponent {
  selectedFile: File | null = null;
  selectedType: 'image' | 'video' = 'image';
  isProcessing: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';
  detectionResults: DetectionResponse | null = null;

  constructor(private router: Router, private http: HttpClient) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.errorMessage = '';
      this.successMessage = '';
      this.detectionResults = null;
      console.log('Selected file:', file);
    }
  }

  onTypeChange(type: 'image' | 'video') {
    this.selectedType = type;
    this.selectedFile = null;
    this.errorMessage = '';
    this.successMessage = '';
    this.detectionResults = null;
  }

  validateFile(): boolean {
    if (!this.selectedFile) {
      this.errorMessage = 'Please select a file before processing.';
      return false;
    }

    const maxSize = this.selectedType === 'image' ? 10 * 1024 * 1024 : 100 * 1024 * 1024;
    if (this.selectedFile.size > maxSize) {
      this.errorMessage = `File size too large. Maximum ${this.selectedType === 'image' ? '10MB' : '100MB'} allowed.`;
      return false;
    }

    const allowedTypes = this.selectedType === 'image' 
      ? ['image/jpeg', 'image/jpg', 'image/png', 'image/bmp']
      : ['video/mp4', 'video/mov', 'video/avi', 'video/mkv'];

    if (!allowedTypes.includes(this.selectedFile.type)) {
      this.errorMessage = `Invalid file type. Allowed: ${allowedTypes.join(', ')}`;
      return false;
    }

    return true;
  }

  processDetection() {
    if (!this.validateFile()) {
      return;
    }

    this.isProcessing = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formData = new FormData();
    if (this.selectedType === 'image') {
      formData.append('image', this.selectedFile!);
    } else {
      formData.append('video', this.selectedFile!);
    }

    const endpoint = 'http://127.0.0.1:8802/api/accounts/detect/';

    this.http.post<DetectionResponse>(endpoint, formData).subscribe({
      next: (response) => {
        this.isProcessing = false;
        this.detectionResults = response;
        
        if (this.selectedType === 'image') {
          const detectionCount = response.detections ? response.detections.length : 0;
          this.successMessage = `Detection complete! Found ${detectionCount} cricket ball(s).`;
        } else {
          const frameCount = response.total_detected_frames || 0;
          this.successMessage = `Video processing complete! Detected balls in ${frameCount} frames.`;
        }
      },
      error: (err) => {
        this.isProcessing = false;
        console.error('Detection failed:', err);
        this.errorMessage = err?.error?.error || 'Ball detection failed. Please try again.';
      }
    });
  }

  downloadResult() {
    if (this.detectionResults && this.detectionResults.output_image_url) {
      const link = document.createElement('a');
      link.href = this.detectionResults.output_image_url;
      link.download = `ball_detection_result_${Date.now()}.jpg`;
      link.click();
    }
  }

  resetForm() {
    this.selectedFile = null;
    this.errorMessage = '';
    this.successMessage = '';
    this.detectionResults = null;
    this.isProcessing = false;
  }

  navigateBack() {
    this.router.navigate(['/analysis-dashboard']);
  }

  getDetectionCount(): number {
    return this.detectionResults && this.detectionResults.detections ? this.detectionResults.detections.length : 0;
  }

  getFirstConfidence(): string {
    if (this.detectionResults && this.detectionResults.detections && this.detectionResults.detections.length > 0) {
      return (this.detectionResults.detections[0].confidence * 100).toFixed(1) + '%';
    }
    return 'N/A';
  }

  getFrameCount(): number {
    return this.detectionResults && this.detectionResults.frames ? this.detectionResults.frames.length : 0;
  }

  getTotalDetections(): number {
    return this.detectionResults && this.detectionResults.detections ? this.detectionResults.detections.length : 0;
  }
}