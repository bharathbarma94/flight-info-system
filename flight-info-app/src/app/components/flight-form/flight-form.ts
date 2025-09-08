import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';
import { FlightApiService } from '../../services/flight-api';
import { FlightInfoPayload } from '../../models/flight-info.interface';

@Component({
  selector: 'app-flight-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './flight-form.html',
  styleUrl: './flight-form.scss'
})
export class FlightFormComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private flightApiService = inject(FlightApiService);
  private router = inject(Router);

  flightForm: FormGroup;
  isSubmitting = false;
  submitMessage = '';
  submitSuccess = false;

  constructor() {
    this.flightForm = this.fb.group({
      airline: ['', [Validators.required, Validators.minLength(2)]],
      arrivalDate: ['', Validators.required],
      arrivalTime: ['', Validators.required],
      flightNumber: ['', [Validators.required, Validators.minLength(2)]],
      numOfGuests: [1, [Validators.required, Validators.min(1), Validators.max(50)]],
      comments: ['']
    });
  }

  async onSubmit(): Promise<void> {
    if (this.flightForm.valid) {
      this.isSubmitting = true;
      this.submitMessage = '';

      try {
        const formData: FlightInfoPayload = this.flightForm.value;

        this.flightApiService.submitFlightInfo(formData).subscribe({
          next: (response) => {
            this.submitSuccess = true;
            this.submitMessage = 'Flight information submitted successfully!';
            this.flightForm.reset();
            this.flightForm.patchValue({ numOfGuests: 1 });
            this.isSubmitting = false;
          },
          error: (error) => {
            this.submitSuccess = false;
            this.submitMessage = 'Failed to submit flight information. Please try again.';
            this.isSubmitting = false;
          }
        });
      } catch (error) {
        this.submitSuccess = false;
        this.submitMessage = 'An error occurred. Please try again.';
        this.isSubmitting = false;
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  async signOut(): Promise<void> {
    try {
      await this.authService.signOut();
      this.router.navigate(['/login']);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.flightForm.controls).forEach(key => {
      const control = this.flightForm.get(key);
      control?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.flightForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} is required`;
      if (field.errors['minlength']) return `${fieldName} is too short`;
      if (field.errors['min']) return `${fieldName} must be at least 1`;
      if (field.errors['max']) return `${fieldName} cannot exceed 50`;
    }
    return '';
  }
}
