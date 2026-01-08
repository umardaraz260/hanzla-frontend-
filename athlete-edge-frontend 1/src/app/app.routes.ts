import { Routes } from '@angular/router';
import { MainPageComponent } from './main-page/main-page.component';
import { LoginComponent } from './login-page/login-page.component';
import { SignupPageComponent } from './signup-page/signup-page.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { DashboardPageComponent } from './dashboard-page/dashboard-page.component';
import { LoginDashboardComponent } from './login-dashboard/login-dashboard.component';
import { HelpSupportComponent } from './help-support/help-support.component';
import { AnalysisDashboardComponent } from './analysis-dashboard/analysis-dashboard.component';
import { ProfileManageComponent } from './profile-manage/profile-manage.component';
import { RealTimeFeedbackDashboardComponent } from './real-time-feedback-dashboard/real-time-feedback-dashboard.component';
import { AnalyticsDasboardComponent } from './analytics-dasboard/analytics-dasboard.component';
import { PerformanceDashboardComponent } from './performance-dashboard/performance-dashboard.component';
import { SettingsComponent } from './settings/settings.component';
import { UploadVideoComponent } from './upload-video/upload-video.component';
import { PerformanceComparisonComponent } from './performance-comparison/performance-comparison.component';
import { CreateAthleteComponent } from './create-athlete/create-athlete.component';
import { AthleteDataComponent } from './athlete-data/athlete-data.component';
import { AttendanceComponent } from './attendence/attendence.component';
import { ViewReportComponent } from './view-report/view-report.component';
import { BallDetectionComponent } from './ball-detection/ball-detection.component';
import { ChatBotComponent } from './chat-bot/chat-bot.component';


export const routes: Routes = [
  {
    path: '',
    component: MainPageComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'signup',
    component: SignupPageComponent
  },
  {
    path: 'forgot-password',
    component: ForgotPasswordComponent
  },
  {
    path: 'athlete-data',
    component: AthleteDataComponent
  },
  {
    path: 'dashboard',
    component: DashboardPageComponent
  },
  {
    path: 'login-dashboard',
    component: LoginDashboardComponent
  },
  {
    path: 'help-support',
    component: HelpSupportComponent
  },
  {
    path: 'analysis-dashboard',
    component: AnalysisDashboardComponent
  },
  {
    path: 'profile',
    component: ProfileManageComponent
  },
  {
    path: 'realtime-feedback',
    component: RealTimeFeedbackDashboardComponent
  },
  {
    path: 'analytics-dashboard',
    component: AnalyticsDasboardComponent
  },
  {
    path: 'performance-dashboard',
    component: PerformanceDashboardComponent
  },
  {
    path: 'settings',
    component : SettingsComponent
  },
  {
    path: 'upload-video',
    component: UploadVideoComponent
  },
  {
    path: 'performance-comparison',
    component: PerformanceComparisonComponent
  },
  {
    path: 'create-athlete',
    component: CreateAthleteComponent
  },
  { 
    path: 'attendence', 
    component: AttendanceComponent 
  },
  {
    path: 'view-report',
    component: ViewReportComponent
  },
  {
    path: 'ball-detection',
    component: BallDetectionComponent
  },
  {
    path: 'chatbot',
    component: ChatBotComponent
  }
];