import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { routes } from './app.routes';

// ✅ Components
import { SignupPageComponent } from './signup-page/signup-page.component';
import { LoginPageComponent } from './login-page/login-page.component';
import { MainPageComponent } from './main-page/main-page.component';
// ... baaqi components bhi agar hain toh unko bhi add karo

@NgModule({
  declarations: [
    AppComponent,
    SignupPageComponent,
    LoginPageComponent,
    MainPageComponent,
    // ... add all other components here
  ],
  imports: [
    BrowserModule,
    FormsModule,        // ✅ ngModel ke liye
    HttpClientModule,   // ✅ HttpClient ke liye
    CommonModule,       // ✅ [ngClass] ke liye
    RouterModule.forRoot(routes)
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
