import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { FlightFormComponent } from './components/flight-form/flight-form';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // TEMPORARY: Redirect directly to flight form for testing
  { path: '', redirectTo: '/flight-form', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'flight-form', component: FlightFormComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/flight-form' }
];
