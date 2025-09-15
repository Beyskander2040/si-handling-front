import { Component } from '@angular/core';

@Component({
  selector: 'app-powerbi-report',
  templateUrl: './powerbi-report.component.html',
  styleUrls: ['./powerbi-report.component.scss'],
  standalone:false,
})
export class PowerbiReportComponent {
  reportUrl: string = 'https://app.powerbi.com/groups/me/reports/48163a72-5d23-4b81-86ac-e70da396ea31?experience=power-bi';

}
