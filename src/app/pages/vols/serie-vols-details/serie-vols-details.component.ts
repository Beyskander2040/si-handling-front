import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { SweetAlertOptions } from 'sweetalert2';
import { SerieVolDetailsDTO, VoltestService } from '../Service/voltest.service';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-serie-vols-details',
  templateUrl: './serie-vols-details.component.html',
  styleUrls: ['./serie-vols-details.component.scss'],
  standalone: false
})
export class SerieVolsDetailsComponent implements OnInit, AfterViewInit {
consulter(volId: number): void {
 const route = ['/apps/volsimple/', volId]; 
  this.router.navigate(route);}
redirectToVolEdit(volId: number): void {
  const route = ['apps/volsimple/update', volId]; 
  this.router.navigate(route);
}

formModal: TemplateRef<any>;
create() {
throw new Error('Method not implemented.');
}
edit($event: number) {
throw new Error('Method not implemented.');
}
delete($event: number) {
throw new Error('Method not implemented.');
}
  serieVolDetails!: SerieVolDetailsDTO;
  private readonly statusConfig: Record<string, { class: string, label: string }> = {
    PLANIFIER: { class: 'bg-primary', label: 'Planifié' },
    PARTI: { class: 'bg-info', label: 'Parti' },
    ARRIVER: { class: 'bg-success', label: 'Arrivé' },
    RETARDE: { class: 'bg-warning text-dark', label: 'Retardé' },
    ANNULER: { class: 'bg-danger', label: 'Annulé' }
  };
editFlight(arg0: number) {
throw new Error('Method not implemented.');
}
viewFlightDetails(arg0: number) {
throw new Error('Method not implemented.');
}
   isCollapsed: boolean;
  showContactModal = false;
  isLoading = true;
@ViewChild('noticeSwal')
  noticeSwal!: SwalComponent;

swalOptions: SweetAlertOptions = {};
reloadEvent: EventEmitter<boolean> = new EventEmitter();

constructor(
  private apiService:VoltestService ,
  private route: ActivatedRoute,
  private router: Router,
  private changeDetectorRef: ChangeDetectorRef ,
   private cdr: ChangeDetectorRef
   ) { }

ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));
       this.loadSerieVolDetails(id);
  
}

loadSerieVolDetails(id: number): void {
  this.isLoading = true;

  this.apiService.getSerieVolDetails(id).subscribe({
    next: (data) => {
      // Transformation des dates
      data.vols.forEach(vol => {
        if (Array.isArray(vol.heurePlanifieeDepart)) {
          vol.heurePlanifieeDepart = new Date(
            vol.heurePlanifieeDepart[0],
            vol.heurePlanifieeDepart[1] - 1,
            vol.heurePlanifieeDepart[2],
            vol.heurePlanifieeDepart[3],
            vol.heurePlanifieeDepart[4]
          );
        }

        if (Array.isArray(vol.heurePlanifieeArrivee)) {
          vol.heurePlanifieeArrivee = new Date(
            vol.heurePlanifieeArrivee[0],
            vol.heurePlanifieeArrivee[1] - 1,
            vol.heurePlanifieeArrivee[2],
            vol.heurePlanifieeArrivee[3],
            vol.heurePlanifieeArrivee[4]
          );
        }
      });

      this.serieVolDetails = data;
      this.isLoading = false;
    },
    error: (err) => {
      console.error('Erreur lors du chargement des détails :', err);
      this.isLoading = false;
    }
  });
}



  getStatusClass(status: string): string {
    return this.statusConfig[status]?.class || 'bg-secondary';
  }
getStatusLabel(status: string): string {
    return this.statusConfig[status]?.label || status;
  }

getCompletedFlightsCount(): number {
  return this.serieVolDetails?.vols.filter(v => v.accompli).length || 0;
}

getPendingFlightsCount(): number {
  return this.serieVolDetails?.vols.filter(v => !v.accompli && v.statutVol !== 'ANNULE').length || 0;
}
getCancelledFlightsCount(): number {
  return this.serieVolDetails?.vols.filter(v => v.statutVol === 'ANNULE').length || 0;
}

  ngAfterViewInit(): void {
    // throw new Error('Method not implemented.');
  }

}
