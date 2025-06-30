import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnInit, ViewChild } from '@angular/core';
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
   isCollapsed: boolean;
  showContactModal = false;
  isLoading = false;
@ViewChild('noticeSwal')
  noticeSwal!: SwalComponent;

swalOptions: SweetAlertOptions = {};
reloadEvent: EventEmitter<boolean> = new EventEmitter();
  serieVolDetails!: SerieVolDetailsDTO;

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
        this.serieVolDetails = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des détails :', err);
        this.isLoading = false;
      }
    });
  }

 
  ngAfterViewInit(): void {
    // throw new Error('Method not implemented.');
  }

}
