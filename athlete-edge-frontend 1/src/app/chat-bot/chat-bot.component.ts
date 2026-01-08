import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  standalone: true,
  selector: 'app-chat-bot',
  imports: [CommonModule, RouterModule, FormsModule, HttpClientModule],
  templateUrl: './chat-bot.component.html',
  styleUrls: ['./chat-bot.component.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.5s ease-in', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class ChatBotComponent {
  showChat = false;
  messages: { role: string; content: string }[] = [];
  userInput = '';
  threadId = '';
  isTyping = false;
  API_BASE = 'http://127.0.0.1:8802/api'; // Updated to match backend port

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit() {
    if (typeof window !== 'undefined') {
      // Browser-safe UUID
      this.threadId = localStorage.getItem('threadId') || this.generateUUID();
      localStorage.setItem('threadId', this.threadId);
    } else {
      this.threadId = this.generateUUID();
    }
  }

  private generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  navigateTo(path: string) {
    this.router.navigate([`/${path}`]);
  }

  toggleChat() {
    this.showChat = !this.showChat;
  }

  quickMessage(message: string) {
    this.userInput = message;
    this.sendMessage();
  }

  clearChat() {
    this.messages = [];
  }

  getCurrentTime(): string {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  sendMessage() {
    const message = this.userInput.trim();
    if (!message || this.isTyping) return;

    this.messages.push({ role: 'user', content: message });
    this.userInput = '';
    this.isTyping = true;

    // Simulate typing delay
    setTimeout(() => {
      // Call Django API or provide default responses
      this.http.post<any>(`${this.API_BASE}/chat/`, { message, thread_id: this.threadId })
        .subscribe({
          next: (res) => {
            this.isTyping = false;
            this.messages.push({ role: 'assistant', content: res.response || this.getDefaultResponse(message) });
            this.scrollToBottom();
          },
          error: (err) => {
            this.isTyping = false;
            this.messages.push({ role: 'assistant', content: this.getDefaultResponse(message) });
            this.scrollToBottom();
            console.error(err);
          }
        });
    }, 1000);
  }

  private getDefaultResponse(message: string): string {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('ball detection') || lowerMessage.includes('detection')) {
      return 'Ball detection is one of our key features! You can upload videos and our AI will analyze ball movements, trajectories, and provide detailed insights about your performance. Visit the Ball Detection section from the dashboard to get started.';
    } else if (lowerMessage.includes('performance') || lowerMessage.includes('metrics')) {
      return 'Our performance analytics include speed analysis, accuracy measurements, trajectory tracking, and improvement suggestions. You can view detailed reports in the Performance Dashboard section.';
    } else if (lowerMessage.includes('upload') || lowerMessage.includes('video')) {
      return 'To upload training videos: 1) Go to Upload Video section, 2) Select your video file, 3) Choose the sport type, 4) Click upload. Our AI will process it and provide detailed analysis within minutes.';
    } else if (lowerMessage.includes('dashboard') || lowerMessage.includes('features')) {
      return 'Athlete Edge offers: 🎯 AI Ball Detection, 📊 Performance Analytics, ⚡ Real-time Feedback, 🏆 Progress Tracking, 👥 Athlete Management, and 📈 Detailed Reports. Navigate through the dashboard to explore all features!';
    } else if (lowerMessage.includes('help')) {
      return 'I\'m here to help! You can ask me about: Ball detection analysis, Performance metrics, Video uploads, Dashboard features, Account settings, or any other questions about Athlete Edge.';
    } else {
      return 'Thanks for your question! I\'m here to help you with Athlete Edge features. You can ask me about ball detection, performance analytics, video uploads, or any other features. How can I assist you today?';
    }
  }

  private scrollToBottom() {
    setTimeout(() => {
      const chatMessages = document.querySelector('.chat-messages');
      if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }
    }, 100);
  }
}
