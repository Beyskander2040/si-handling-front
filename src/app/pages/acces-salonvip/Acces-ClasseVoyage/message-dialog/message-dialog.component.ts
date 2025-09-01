import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message-dialog',
  template: `
    <div class="modal-container">
      <div class="modal-header">
        <h2 mat-dialog-title class="modal-title" [class]="data.type">
          <i class="material-icons">{{ getIcon() }}</i>
          {{ data.title }}
        </h2>
        <button mat-dialog-close class="close-button">
          <i class="material-icons">close</i>
        </button>
      </div>
      
      <mat-dialog-content class="modal-content">
        <p class="modal-message">{{ data.message }}</p>
      </mat-dialog-content>
      
      <mat-dialog-actions align="end" class="modal-actions">
        <button mat-button class="modal-button primary" [mat-dialog-close]="true">OK</button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .modal-container {
      background: white;
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
      width: 100%;
      max-width: 500px;
      overflow: hidden;
      animation: slideUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      transform-origin: center;
    }

    .modal-header {
      padding: 24px 24px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #f0f0f0;
    }

    .modal-title {
      font-size: 1.5rem;
      font-weight: 600;
      margin: 0;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .modal-title.success {
      color: #2e7d32;
    }

    .modal-title.error {
      color: #d32f2f;
    }

    .modal-title.info {
      color: #1976d2;
    }

    .close-button {
      background: transparent;
      border: none;
      color: #666;
      cursor: pointer;
      font-size: 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      transition: background-color 0.2s;
    }

    .close-button:hover {
      background-color: rgba(0, 0, 0, 0.05);
    }

    .modal-content {
      padding: 24px;
      line-height: 1.6;
      font-size: 1rem;
      color: #555;
    }

    .modal-message {
      margin-bottom: 24px;
      padding: 10px;
      border-radius: 8px;
      background-color: #f9f9f9;
    }

    .modal-actions {
      padding: 16px 24px 24px;
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }

    .modal-button {
      padding: 10px 20px;
      border: none;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
      font-family: 'Inter', sans-serif;
      min-width: 80px;
    }

    .modal-button.primary {
      background: linear-gradient(to right, #6c5ce7, #8e7ce7);
      color: white;
      box-shadow: 0 4px 10px rgba(108, 92, 231, 0.3);
    }

    .modal-button.primary:hover {
      box-shadow: 0 6px 15px rgba(108, 92, 231, 0.4);
      transform: translateY(-2px);
    }

    .modal-button.primary:active {
      transform: translateY(0);
    }

    @keyframes slideUp {
      from { 
        opacity: 0;
        transform: translateY(30px) scale(0.95);
      }
      to { 
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    /* Responsive */
    @media (max-width: 600px) {
      .modal-container {
        width: 95%;
      }
      
      .modal-header {
        padding: 20px 20px 14px;
      }
      
      .modal-content {
        padding: 20px;
      }
      
      .modal-actions {
        padding: 14px 20px 20px;
      }
    }
  `],
  imports: [MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, CommonModule]
})
export class MessageDialogComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { 
      title: string; 
      message: string;
      type?: 'success' | 'error' | 'info'
    }
  ) {
    // Définir le type par défaut si non spécifié
    if (!this.data.type) {
      this.data.type = 'info';
    }
  }

  getIcon(): string {
    switch (this.data.type) {
      case 'success': return 'check_circle';
      case 'error': return 'error';
      default: return 'info';
    }
  }
}