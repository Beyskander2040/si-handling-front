import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgbNavModule, NgbDropdownModule, NgbCollapseModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { SharedModule } from 'src/app/_metronic/shared/shared.module';
import { CrudModule } from 'src/app/modules/crud/crud.module';
import { AvionDetailsComponent } from '../type-avion/avion-details/avion-details.component';
import { AvionsListingComponent } from '../type-avion/avions-listing/avions-listing.component';
import { SalonVipDashboardComponent } from './salon-vip-dashboard/salon-vip-dashboard.component';

import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ClassevoyageComponent } from './ClasseDeVoyage/classevoyage/classevoyage.component';
import { CreateClasseVoyageComponent } from './ClasseDeVoyage/create-classe-voyage/create-classe-voyage.component';
import { ClasseVoyageDetailComponent } from './ClasseDeVoyage/classe-voyage-detail/classe-voyage-detail.component';
import { CartefidiliteComponent } from './CarteFidilite/cartefidilite/cartefidilite.component';
import { CarteFidiliteDetailComponent } from './CarteFidilite/carte-fidilite-detail/carte-fidilite-detail.component';
import { CreateCarteFidiliteComponent } from './CarteFidilite/create-carte-fidilite/create-carte-fidilite.component';
import { CarteFidiliteUpdateComponent } from './CarteFidilite/carte-fidilite-update/carte-fidilite-update.component';
import { ClasseVoyageUpdateComponent } from './ClasseDeVoyage/classe-voyage-update/classe-voyage-update.component';
import { ConventionsComponent } from './Convention/conventions/conventions.component';
import { ConventionCreateComponent } from './Convention/convention-create/convention-create.component';
import { ConventionUpdateComponent } from './Convention/convention-update/convention-update.component';
import { InvitationsListingComponent } from './Invitation/invitations-listing/invitations-listing.component';
import { InvitationAddComponent } from './Invitation/invitation-add/invitation-add.component';
import { InvitationUpdateComponent } from './Invitation/invitation-update/invitation-update.component';
import { ConventiondetailComponent } from './Convention/conventiondetail/conventiondetail.component';

@NgModule({
  declarations: [
   SalonVipDashboardComponent,
   ClassevoyageComponent,
   CreateClasseVoyageComponent,
   ClasseVoyageDetailComponent,
   CartefidiliteComponent,
   CarteFidiliteDetailComponent,
   CreateCarteFidiliteComponent,
   CreateCarteFidiliteComponent,
   CarteFidiliteUpdateComponent,
   ClasseVoyageUpdateComponent,
   ConventionsComponent,
   ConventionCreateComponent,
   ConventionUpdateComponent,
   InvitationsListingComponent,
   InvitationAddComponent,
   InvitationUpdateComponent,
   ConventiondetailComponent
  
  ],
  imports: [
    RouterModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ReactiveFormsModule,
    RouterModule.forChild([
      {
        path: '',
        component: SalonVipDashboardComponent,       
      },
         {
        path: 'cartefidilite',
        component:  CartefidiliteComponent,       
        },
        {
        path: 'ClasseVoyage',
        component: ClassevoyageComponent,       
      },
      {
        path: 'create/:id',
        component: CreateClasseVoyageComponent,
      },
       {
        path: 'ClasseVoyage/:id',
        component: ClasseVoyageDetailComponent,       
       },

        { path: 'ClasseVoyage/update/:id',
         component: ClasseVoyageUpdateComponent
       },
        {
        path: 'cartefidilite/:id',
        component:  CarteFidiliteDetailComponent,       
        },
        {
           path: 'cartefidilite/create/:id',
           component: CreateCarteFidiliteComponent,
        },
         {
           path: 'cartefidilite/update/:id',
           component: CarteFidiliteUpdateComponent,
        },
        {
        path: 'conventions',
        component:  ConventionsComponent,       
        },
        {
        path: 'conventions/create',
        component:  ConventionCreateComponent,       
        },
        {
        path: 'conventions/update/:id',
        component:  ConventionUpdateComponent,       
        },
           {
        path: 'conventions/update/:id',
        component:  ConventionUpdateComponent,       
        },   {
        path: 'conventions/:id',
        component:ConventiondetailComponent,       
        },
         {
        path: 'invitations',
        component:  InvitationsListingComponent,       
        },
  {
        path: 'invitations/create',
        component:  InvitationAddComponent,       
        },
  {
        path: 'invitations/update/:id',
        component:  InvitationUpdateComponent,       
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
export class SalonVipModule { }
