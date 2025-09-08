import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoading = false;
  errorMessage = '';

  constructor() {
    this.authService.user$.subscribe(user => {
      if (user) {
        this.router.navigate(['/flight-form']);
      }
    });
  }

  async signInWithGoogle(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      await this.authService.signInWithGoogle();
      this.router.navigate(['/flight-form']);
    } catch (error: any) {
      this.errorMessage = 'Failed to sign in. Please try again.';
    } finally {
      this.isLoading = false;
    }
  }
}
