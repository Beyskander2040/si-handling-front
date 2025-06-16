
import { CompagniesListingComponent } from './compagnies-listing/compagnies-listing.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgbNavModule, NgbDropdownModule, NgbCollapseModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { CrudModule } from 'src/app/modules/crud/crud.module';
import { SharedModule } from 'src/app/_metronic/shared/shared.module';
import { CompagnieDetailsComponent } from './compagnie-details/compagnie-details.component';
import { CompagnieHistoriqueComponent } from './compagnie-historique/compagnie-historique.component';


@NgModule({
  declarations: [CompagniesListingComponent,CompagnieDetailsComponent,CompagnieHistoriqueComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
 RouterModule.forChild([
      {
        path: '',
        component: CompagniesListingComponent ,
      },
          { path: ':id/historique', component: CompagnieHistoriqueComponent },

      {
        path: ':id',
        component: CompagnieDetailsComponent,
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
export class CompagniesModule { }
