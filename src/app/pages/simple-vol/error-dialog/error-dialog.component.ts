import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-error-dialog',
  templateUrl: './error-dialog.component.html',
  styleUrl: './error-dialog.component.scss',
   imports: [MatDialogModule,CommonModule,MatIconModule
],
    standalone: true,
})
export class ErrorDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ErrorDialogComponent>,
   @Inject(MAT_DIALOG_DATA) public data: {
      title: string;
      message: string;
      code?: string;
      confirm?: boolean;
      confirmText?: string;
    }
  ) {}

  close(): void {
    this.dialogRef.close();
  }
  
}