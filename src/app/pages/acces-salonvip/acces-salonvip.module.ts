import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbCollapseModule, NgbDropdownModule, NgbNavModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { AccesDashboardComponent } from './acces-dashboard/acces-dashboard.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { SharedModule } from 'src/app/_metronic/shared/shared.module';
import { CrudModule } from 'src/app/modules/crud/crud.module';
import { MatDialogModule } from '@angular/material/dialog';
import { ValiderclasseComponent } from './Acces-ClasseVoyage/validerclasse/validerclasse.component';
import { ValidercarteComponent } from './Acces-CarteFidilite/validercarte/validercarte.component';
import { ValiderInvitationComponent } from './Acces-Invitation/valider-invitation/valider-invitation.component';
import { PaimentComponent } from './Paiement/paiment/paiment.component';
import { ValiderConventionComponent } from './Acces-Convention/valider-convention/valider-convention.component';



@NgModule({
  declarations: [AccesDashboardComponent,ValiderclasseComponent,ValidercarteComponent,
    ValiderInvitationComponent,PaimentComponent,ValiderConventionComponent],
 imports: [
    RouterModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ReactiveFormsModule,
     MatDialogModule,
    RouterModule.forChild([
      {
        path: '',
        component: AccesDashboardComponent,       
      },
        {
        path: 'ValiderClassedeVoyage',
        component: ValiderclasseComponent,       
      },
        {
        path: 'ValiderCarteFidilite',
        component: ValidercarteComponent,       
      },
      {
        path: 'ValiderInvitation',
        component: ValiderInvitationComponent,       
      },
       {
        path: 'paiment',
        component: PaimentComponent,       
      },
   {
        path: 'convention',
        component: ValiderConventionComponent,       
      },
    ]),
    MatGridListModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    CrudModule,
    SharedModule,
    NgbNavModule,
    NgbDropdownModule,
    NgbCollapseModule,
    NgbTooltipModule,
    SweetAlert2Module.forChild(),
  ]
})
export class AccesSalonvipModule { }
