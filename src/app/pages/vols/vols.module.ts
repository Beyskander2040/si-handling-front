import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { SerieVolsListingComponent } from './serie-vols-listing/serie-vols-listing.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgbNavModule, NgbDropdownModule, NgbCollapseModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { SharedModule } from 'src/app/_metronic/shared/shared.module';
import { CrudModule } from 'src/app/modules/crud/crud.module';
import { SerieVolsDetailsComponent } from './serie-vols-details/serie-vols-details.component';
import { DateUtilsService } from './Service/DateUtilsService';
import { SerievolFormComponent } from './serievol-form/serievol-form.component';
import { MatDialogModule } from '@angular/material/dialog';
import { ImportResultDialogComponent } from './import-result-dialog/import-result-dialog.component';
import { MatIconModule } from '@angular/material/icon';



@NgModule({
  declarations: [SerieVolsListingComponent,SerieVolsDetailsComponent,SerievolFormComponent],
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatIconModule,

    ReactiveFormsModule,
    RouterModule.forChild([
      {
        path: '',
        component: SerieVolsListingComponent,
      },
       {
              path: 'create',
              component: SerievolFormComponent 
            },
        {
              path: ':id',
              component: SerieVolsDetailsComponent,
            },
        
       ]),

    CrudModule,
        

    SharedModule,
    NgbNavModule,
    NgbDropdownModule,
    NgbCollapseModule,
    NgbTooltipModule,
    SweetAlert2Module.forChild(),
    ],
    providers: [
    DatePipe, // Explicitly provide DatePipe
    DateUtilsService
  ]
})
export class VolsModule { }
