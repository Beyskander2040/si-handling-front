import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';


@Component({
   selector: 'app-import-result-dialog',
  templateUrl: './import-result-dialog.component.html',
  imports: [MatDialogModule,CommonModule,MatIconModule
],
    standalone: true,

})
export class ImportResultDialogComponent {
constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}


}
