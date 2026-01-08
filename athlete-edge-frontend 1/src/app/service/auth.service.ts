// src/app/service/auth.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../enviorments/enviorment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private signupUrl = `${environment.apiBaseUrl}/accounts/sign-up/`;
  private loginUrl = `${environment.apiBaseUrl}/accounts/login/`;
  private forgetPasswordUrl = `${environment.apiBaseUrl}/accounts/forget-password/`;
  private uploadVideoUrl = `${environment.apiBaseUrl}/accounts/upload-video/`;  // ✅ Video Upload
  private createAthlete = `${environment.apiBaseUrl}/accounts/create-athlete/`;

  constructor(private http: HttpClient) {


  }

  // ✅ Signup API
  registerUser(payload: any): Observable<any> {
    return this.http.post(this.signupUrl, payload);
  }

  // ✅ Login API
  loginUser(payload: any): Observable<any> {
    return this.http.post(this.loginUrl, payload);
  }
  create() {
    if (typeof window === 'undefined' || !window.localStorage) {
      return new HttpHeaders({
        'Content-Type': 'application/json'
      });
    }
    
    const rawToken = localStorage.getItem('access_token');
    const token = rawToken ? rawToken.trim() : null
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.get(this.createAthlete, { headers });
  }
  // ✅ Forget Password API
  forgetPassword(payload: any): Observable<any> {
    return this.http.post(this.forgetPasswordUrl, payload);
  }

  // ✅ Get Athlete Data API
  getAthleteData(): Observable<any> {
    if (typeof window === 'undefined' || !window.localStorage) {
      throw new Error('localStorage not available');
    }
    
    const accessToken = localStorage.getItem('access_token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    });

    return this.http.get('http://127.0.0.1:8802/api/accounts/athletes/', { headers });
  }
  uploadTrainingVideo(file: File): Observable<any> {
    if (typeof window === 'undefined' || !window.localStorage) {
      throw new Error('localStorage not available');
    }
    
    const accessToken = localStorage.getItem('access_token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${accessToken}`
    });

    const formData = new FormData();
    formData.append('video', file);

    return this.http.post(this.uploadVideoUrl, formData, { headers });
  }
}
