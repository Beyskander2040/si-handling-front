import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loading-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div style="display: flex; flex-direction: column; align-items: center; padding: 20px;">
      <mat-spinner diameter="50"></mat-spinner>
      <p style="margin-top: 15px;">Traitement en cours...</p>
    </div>
  `
})
export class LoadingDialogComponent {}