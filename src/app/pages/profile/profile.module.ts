import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgbNavModule, NgbDropdownModule, NgbCollapseModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { CrudModule } from 'src/app/modules/crud/crud.module';
import { SharedModule } from 'src/app/_metronic/shared/shared.module';
import { ProfileListingComponent } from './profile-listing/profile-listing.component';
import { ProfileDetailsComponent } from './profile-details/profile-details.component';



@NgModule({
  declarations: [ProfileDetailsComponent,ProfileListingComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
 RouterModule.forChild([
      {
        path: '',
        component: ProfileListingComponent ,
      },
      {
        path: ':id',
        component: ProfileDetailsComponent,
      },
    ]),
    CrudModule,
    SharedModule,
    NgbNavModule,
    NgbDropdownModule,
    NgbCollapseModule,
    NgbTooltipModule,
    SweetAlert2Module.forChild(),
  ]
})
export class ProfileModule { }
