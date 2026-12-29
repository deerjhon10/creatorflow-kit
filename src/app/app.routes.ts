import { Routes } from '@angular/router';
import { AppComponent } from './app';

export const routes: Routes = [
  { path: '', component: AppComponent },
  { path: 'pro', component: AppComponent },
  { path: '**', redirectTo: '' }
];
