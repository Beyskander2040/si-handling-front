import { Component, EventEmitter, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Config } from 'datatables.net';
import { VolDTO, VolResponseDto, VoltestService } from '../../vols/Service/voltest.service';
import { Router, ActivatedRoute } from '@angular/router';
import { CompagniesServiceTest } from '../../compagnies/Service/compagnies-service-test';
import { CommonModule, DatePipe } from '@angular/common';
import { DateUtilsService } from '../../vols/Service/DateUtilsService';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AererportservicetestService } from '../../aereport/Service/aererportservicetest.service';

@Component({
  selector: 'app-simple-vol-listing',
  templateUrl: './simple-vol-listing.component.html',
  styleUrls: ['./simple-vol-listing.component.scss'],
  providers: [
    DateUtilsService
  ],
  standalone: false
})
export class SimpleVolListingComponent implements OnInit{


datatableConfig: Config = {};
reloadEvent: EventEmitter<boolean> = new EventEmitter();
@ViewChild('formModal') formModal: TemplateRef<any>;
 filterForm!: FormGroup;
  vols: VolResponseDto[] = [];       // Liste complète reçue du backend
  volsFiltres: VolResponseDto[] = []; // Liste filtrée affichée

  aeroports: any[] = [];

constructor(
  private dateUtils: DateUtilsService,
  private volService: VoltestService, 
  private router: Router, 
  private route: ActivatedRoute,
  private apiService1: CompagniesServiceTest,
  private aeroportService: AererportservicetestService,
  private fb: FormBuilder,
) {}
  ngOnInit(): void {
 this.filterForm = this.fb.group({
      dateDepart: [''],
      aeroportDepart: [''],
      aeroportArrivee: [''],
      codeVol: [''],
      heureDepart: ['']
    });

    this.loadInitialData();

    this.initializeVolSimpleTable();
  }
create() {
  this.router.navigate(['create'], { relativeTo: this.route });
}
onDetail(id: number): void {
  console.log(id)
  this.router.navigate(['./', id], { relativeTo: this.route });
} 
  loadInitialData() {
    this.aeroportService.getAllAeroports().subscribe(data => this.aeroports = data);
    this.loadVols();
  }
   loadVols() {
    this.volService.getAllVolsIndiv().subscribe(data => {
      this.vols = data;
      this.volsFiltres = data; // par défaut, on affiche tout
    });
  }
applyFilter() {
    const filters = this.filterForm.value;

    this.volsFiltres = this.vols.filter(vol => {
      let match = true;

      if (filters.dateDepart) {
        // Compare uniquement la date (sans l'heure)
        const dateVol = new Date(vol.heurePlanifieeDepart).toISOString().split('T')[0];
        if (dateVol !== filters.dateDepart) match = false;
      }

      if (filters.aeroportDepart) {
        if (vol.aeroportDepart?.id !== +filters.aeroportDepart) match = false;
      }

      if (filters.aeroportArrivee) {
        if (vol.aeroportArrivee?.id !== +filters.aeroportArrivee) match = false;
      }

      if (filters.codeVol) {
        if (!vol.code?.toLowerCase().includes(filters.codeVol.toLowerCase())) match = false;
      }

      if (filters.heureDepart) {
        const heureVol = new Date(vol.heurePlanifieeDepart).toTimeString().slice(0,5);
        if (heureVol !== filters.heureDepart) match = false;
      }

      return match;
    });
  }


 resetFilter() {
    this.filterForm.reset();
    this.volsFiltres = [...this.vols];
  }




initializeVolSimpleTable(): void {
  this.datatableConfig = {
    serverSide: false,
    ajax: (dataTablesParameters: any, callback) => {
      this.volService.getAllVolsIndiv().subscribe({
        next: (resp) => {
          callback({
            data: resp,
            recordsTotal: resp.length,
            recordsFiltered: resp.length
          });
        },
        error: (err) => {
          console.error('Error loading flight data:', err);
          callback({
            data: [],
            recordsTotal: 0,
            recordsFiltered: 0
          });
        }
      });
    },

    columns: [
       { 
        title: 'Code Vol', 
        data: 'code',
        className: 'text-center',
        render: (data) => `<strong>${data}</strong>`
      },
      { 
        title: 'Compagnie', 
        data: 'compagnie',
        className: 'text-center',
        render: (data: any) => {
          return `
            <div class="d-flex align-items-center">
              <img class="secure-logo" 
                   data-filename="${data.logo || ''}" 
                   data-compagnie="${data.nom || ''}"
                   width="200"  
                   height="80"
                   style="object-fit: contain; margin-right: 0.75rem;"/>
              <span>${data.nom || ''}</span>
            </div>
          `;
        }
      },
      {
        title: 'Aéroport Départ',
        data: 'aeroportDepart',
        className: 'text-center',
        render: (data) => {
          return `
            <div>
              <div class="fw-bold">${data.nom}</div>
              <div class="text-muted small">${data.codeIATA} - ${data.ville}</div>
            </div>
          `;
        }
      },
      {
        title: 'Aéroport Arrivée',
        data: 'aeroportArrivee',
        className: 'text-center',
        render: (data) => {
          return `
            <div>
              <div class="fw-bold">${data.nom}</div>
              <div class="text-muted small">${data.codeIATA} - ${data.ville}</div>
            </div>
          `;
        }
      },
      {
        title: 'Avion',
        data: 'avion',
        className: 'text-center',
        render: (data) => {
          return `
            <div>
              <div class="fw-bold">${data.modele}</div>
              <div class="text-muted small">${data.constructeur} (${data.codeType})</div>
            </div>
          `;
        }
      },
      {
        title: 'Horaires',
        data: null,
        className: 'text-center',
        render: (data, type, row) => `
          <div>
            <div class="fw-bold">Départ: ${this.dateUtils.formatTime(row.heurePlanifieeDepart)}</div>
            <div class="text-muted small">Arrivée: ${this.dateUtils.formatTime(row.heurePlanifieeArrivee)}</div>
          </div>
        `
      },
  {
  title: 'Statut',
  data: 'statutVol',
  className: 'text-left',
width: '220px',
  render: (data: string) => {
    const statusMap = {
      PLANIFIER: { 
        label: 'Planifié', 
        class: 'bg-blue-50 text-blue-800 border border-blue-200',
        icon: 'fa-calendar-alt',
        emoji: '📅'
      },
      RETARDE: { 
        label: 'Retardé', 
        class: 'bg-amber-50 text-amber-800 border border-amber-200',
        icon: 'fa-clock',
        emoji: '⏳'
      },
      ANNULER: { 
        label: 'Annulé', 
        class: 'bg-rose-50 text-rose-800 border border-rose-200',
        icon: 'fa-times-circle',
        emoji: '❌'
      },
      ARRIVER: { 
        label: 'Arrivé', 
        class: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
        icon: 'fa-check-circle',
        emoji: '✅'
      },
      PARTI: { 
        label: 'En vol', 
        class: 'bg-sky-50 text-sky-800 border border-sky-200',
        icon: 'fa-plane',
        emoji: '✈️'
      }
    } as const;

    const status = statusMap[data as keyof typeof statusMap] || {
      label: data,
      class: 'bg-gray-100 text-gray-800 border border-gray-200',
      icon: 'fa-question-circle',
      emoji: '❓'
    };

    return `
           <span class="status-badge-large ${status.class} px-4 py-3 d-inline-flex align-items-center gap-3 rounded-lg">
        <span class="emoji-large" style="font-size: 1.3em">${status.emoji}</span>
        <i class="fas ${status.icon}" style="font-size: 1.1em"></i>
        <span class="status-text" style="font-size: 0.95rem; font-weight: 500">${status.label}</span>
      </span>
    `;
  }
},
      {
        title: 'Commentaires',
        data: 'commentaires',
        className: 'text-left',
        width: '200px',
        render: (data) => data ? `<span class="text-truncate d-inline-block" style="max-width: 200px;">${data}</span>` : '<span class="text-muted">Aucun</span>'
      },
    ],
   
      drawCallback: () => {
      const loadLogo = (element: Element) => {
        // Conversion explicite en HTMLImageElement
        const img = element as HTMLImageElement;
        const filename = img.getAttribute('data-filename');
        const compagnieName = img.getAttribute('data-compagnie') || '';
        
        if (!filename) {
          const initial = compagnieName.charAt(0).toUpperCase();
          img.outerHTML = `
            <div class="w-200px h-80px me-3 bg-light-primary rounded-circle d-flex align-items-center justify-content-center">
              <span class="fs-6 text-primary fw-bold">${initial}</span>
            </div>
          `;
          return;
        }

        this.apiService1.getLogo(filename).subscribe({
          next: (blob) => {
            const objectUrl = URL.createObjectURL(blob);
            img.onload = () => URL.revokeObjectURL(objectUrl);
            img.src = objectUrl;
            img.classList.add('rounded-circle');
            img.style.border = '1px solid #eee';
          },
          error: (err) => {
            console.error('Logo loading error:', err);
            const initial = compagnieName.charAt(0).toUpperCase();
            img.outerHTML = `
              <div class="w-30px h-30px me-3 bg-light-primary rounded-circle d-flex align-items-center justify-content-center">
                <span class="fs-6 text-primary fw-bold">${initial}</span>
              </div>
            `;
          }
        });
      };

   document.querySelectorAll('img.secure-logo').forEach((element: Element) => {
        loadLogo(element);
      });    },
    
    // Remplacement de l'URL externe par une configuration interne en français

    
    // Options supplémentaires pour améliorer les performances
 
}}

  editVol(id: number): void {
    // Implement edit functionality
  }

  deleteVol(id: number): void {
    // Implement delete functionality
  }
}