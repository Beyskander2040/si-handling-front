import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { NgbNavModule, NgbDropdownModule, NgbCollapseModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { SharedModule } from 'src/app/_metronic/shared/shared.module';
import { CrudModule } from 'src/app/modules/crud/crud.module';
import { JournalDashboardComponent } from './journal-dashboard/journal-dashboard.component';
import { JournalparcompagnieComponent } from './Compagnie/journalparcompagnie/journalparcompagnie.component';
import { CompagnieDetailsComponent } from '../compagnies/compagnie-details/compagnie-details.component';
import { JournalCompagnieDetailsComponent } from './Compagnie/journal-compagnie-details/journal-compagnie-details.component';
import { MatTableModule } from '@angular/material/table';



@NgModule({
  declarations: [JournalDashboardComponent,JournalparcompagnieComponent,JournalCompagnieDetailsComponent],
  imports: [
       RouterModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ReactiveFormsModule,
        MatTableModule,

    RouterModule.forChild([
    {
      path: '',
      component: JournalDashboardComponent,       
    },
      {
      path: 'journalCompagnie',
      component: JournalparcompagnieComponent,       
    },
      {
      path: 'journalCompagnie/:id',
      component: JournalCompagnieDetailsComponent,       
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
export class JournaldesAccèsModule { }
