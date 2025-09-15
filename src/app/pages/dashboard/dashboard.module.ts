import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { ModalsModule, WidgetsModule } from '../../_metronic/partials';
import { AuthGuard } from 'src/app/modules/auth/services/auth.guard';
import { PowerbiReportComponent } from './powerbi-report/powerbi-report.component';

@NgModule({
  declarations: [DashboardComponent,  
       PowerbiReportComponent,   

],
  imports: [
    CommonModule,

    RouterModule.forChild([
      {
        path: '',
        component: DashboardComponent,
        canActivate: [AuthGuard]

      },
    ]),
    WidgetsModule,
    ModalsModule,
  ],

})
export class DashboardModule {}
