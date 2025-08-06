import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgbNavModule, NgbDropdownModule, NgbCollapseModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { SharedModule } from 'src/app/_metronic/shared/shared.module';
import { CrudModule } from 'src/app/modules/crud/crud.module';
import { SerieVolsDetailsComponent } from '../vols/serie-vols-details/serie-vols-details.component';
import { SerieVolsListingComponent } from '../vols/serie-vols-listing/serie-vols-listing.component';
import { SimpleVolListingComponent } from './simple-vol-listing/simple-vol-listing.component';
import { SimpleVolDetailsComponent } from './simple-vol-details/simple-vol-details.component';
import { DateUtilsService } from '../vols/Service/DateUtilsService';
import { VolFormComponent } from './vol-form/vol-form.component';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';


@NgModule({
  declarations: [SimpleVolListingComponent,SimpleVolDetailsComponent,VolFormComponent],
  imports: [
    MatNativeDateModule ,
    MatDatepickerModule,
        MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    CommonModule,
     FormsModule,
     MatIconModule,
    ReactiveFormsModule,
    RouterModule.forChild([
      {
        path: '',
        component: SimpleVolListingComponent,
      },
        {
        path: 'create',
        component: VolFormComponent 
      },
      {
       path: 'update/:id',
       component: VolFormComponent
     },
      {
        path: ':id',
        component: SimpleVolDetailsComponent,
      }
    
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
export class SimpleVolModule { }
