import { Component, AfterViewInit,EventEmitter, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Config } from 'datatables.net';
import { VolDTO, VolResponseDto, VoltestService } from '../../vols/Service/voltest.service';
import { Router, ActivatedRoute } from '@angular/router';
import { CompagniesServiceTest } from '../../compagnies/Service/compagnies-service-test';
import { CommonModule, DatePipe } from '@angular/common';
import { DateUtilsService } from '../../vols/Service/DateUtilsService';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { AererportservicetestService } from '../../aereport/Service/aererportservicetest.service';
import { DataTableDirective } from 'angular-datatables';
// 👉 Ce type est disponible directement après install des @types
import type { Api } from 'datatables.net';
import { CrudComponent } from 'src/app/modules/crud/crud.component';
import { map, Observable, startWith } from 'rxjs';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { ErrorDialogComponent } from '../error-dialog/error-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';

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
aeroports: any[] = [];
isSending = false;
datatableConfig: Config = {};
reloadEvent: EventEmitter<boolean> = new EventEmitter();
@ViewChild('formModal') formModal: TemplateRef<any>;
filterForm!: FormGroup;
vols: VolResponseDto[] = [];       // Liste complète reçue du backend
volsFiltres: VolResponseDto[] = []; // Liste filtrée affichée
@ViewChild('crudComponent', { static: false })
crudComponent!: CrudComponent;
filterDateValue: string | null = null; // date choisie par l'utilisateur en 'yyyy-mm-dd'
filterCompagnieValue: string = '';
filteredCompagnies!: Observable<string[]>;
compagnieControl = new FormControl('');
compagnies: any[] = [];
compagnieCtrl = new FormControl('');
filteredOptions: Observable<{ nom: string, codeIata: string, display: string }[]>;
filterCodeVolValue: string = '';

setupFilters() {
  // @ts-ignore
  $.fn.dataTable.ext.search.push((settings, data, dataIndex) => {
    const dateVolStr = data[7]?.trim();         // colonne date
    const compagnieNom = data[2]?.trim();       // colonne compagnie
    const codeVol = data[0]?.trim().toLowerCase(); // colonne 0 : code vol

    const matchDate = this.filterDateValue ? dateVolStr === this.filterDateValue : true;
    const matchCompagnie = this.filterCompagnieValue
      ? compagnieNom.toLowerCase().includes(this.filterCompagnieValue.toLowerCase())
      : true;
    const matchCodeVol = this.filterCodeVolValue
      ? codeVol.includes(this.filterCodeVolValue)
      : true;

    return matchDate && matchCompagnie && matchCodeVol;
  });
}
filterByCodeVol(event: Event): void {
  const input = event.target as HTMLInputElement;
  this.filterCodeVolValue = input.value.trim().toLowerCase();

  this.crudComponent.dtInstance.then((dtInstance: Api) => {
    dtInstance.draw();
  });
}


filterByCompagnie(event: Event): void {
  const select = event.target as HTMLSelectElement;
  this.filterCompagnieValue = select.value;


  this.crudComponent.dtInstance.then((dtInstance: Api) => {
    dtInstance.draw();
  });
}
filterByDate(event: MatDatepickerInputEvent<Date>): void {
  const selectedDate = event.value;

  if (!this.crudComponent) {
    console.error("❌ crudComponent is undefined in filterByDate");
    return;
  }

  // Convertir la date en string formatée si besoin
  this.filterDateValue = selectedDate ? selectedDate.toISOString().split('T')[0] : null;

  console.log("✅ Date sélectionnée :", this.filterDateValue);

  this.crudComponent.dtInstance.then((dtInstance: Api) => {
    dtInstance.draw();
  }).catch(err => {
    console.error("❌ Error getting dtInstance in filterByDate:", err);
  });
}




ngAfterViewInit(): void {
  setTimeout(() => {
    this.setupFilters();

    this.crudComponent?.dtInstance.then((dtInstance: Api) => {
      dtInstance.order([2, 'desc']).draw();
    }).catch((err) => {
      console.error("❌ Error getting dtInstance in ngAfterViewInit:", err);
    });
  }, 0);
}
private _filterCompagnies(value: string): any[] {
  const cleanedValue = value
    .replace(/\(.*?\)/g, '') // Supprime tout ce qui est entre parenthèses
    .trim()
    .toLowerCase();

  console.log('🔍 Valeur nettoyée pour le filtre :', cleanedValue);

  return this.compagnies.filter(option => {
    const nom = option.nom?.trim().toLowerCase() || '';
    const codeIata = option.codeIata?.trim().toLowerCase() || '';

    const matchNom = nom.includes(cleanedValue);
    const matchIata = codeIata === cleanedValue;

    console.log('🧪 Comparaison avec compagnie :', {
      originalNom: option.nom,
      originalCodeIata: option.codeIata,
      nomNettoye: nom,
      codeIataNettoye: codeIata,
      matchNom,
      matchIata
    });

    return matchNom || matchIata;
  });
}

onCompagnieSelected(event: MatAutocompleteSelectedEvent) {
  const selected = event.option.value; // "Air Arabia Maroc (3O)"
  const [nom] = selected.split(' ('); // on ne garde que le nom

  this.filterCompagnieValue = nom.trim(); // mettre le nom dans le filtre

  this.crudComponent.dtInstance.then((dtInstance: Api) => {
    dtInstance.draw();
  });
}


constructor(
  private dateUtils: DateUtilsService,
  private volService: VoltestService, 
  private router: Router, 
  private route: ActivatedRoute,
  private apiService1: CompagniesServiceTest,
  private aeroportService: AererportservicetestService,
  private fb: FormBuilder,
  private dialog: MatDialog
) {}
  ngOnInit(): void {
 this.filterForm = this.fb.group({
      dateDepart: [''],
      aeroportDepart: [''],
      aeroportArrivee: [''],
      codeVol: [''],
      heureDepart: [''],
      messageMvt: [''] // nouveau champ
    });
    this.loadInitialData();
    this.initializeVolSimpleTable();
this.apiService1.getAllCompagnies().subscribe((data: any[]) => {
  this.compagnies = data.map(c => ({
    ...c,
    display: `${c.nom} (${c.codeIata})`
  }));

  this.filteredOptions = this.compagnieCtrl.valueChanges.pipe(
    startWith(''),
    map(value => this._filterCompagnies(value || ''))
  );
});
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
                   data-filename="${data?.logo || ''}" 
                   data-compagnie="${data?.nom || ''}"
                   width="120"  
                   height="60"
                   style="object-fit: contain; margin-right: 0.75rem;"/>
              <span>${data?.nom || ''}</span>
            </div>
          `;
        }
      },
      {
  title: 'Nom Compagnie',
  data: 'compagnie.nom',
  visible: false // 🔒 masquée dans l'affichage mais utilisable dans les filtres
},
      {
        title: 'Aéroport Départ',
        data: 'aeroportDepart',
        className: 'text-center',
        render: (data) => {
          return `
            <div>
              <div class="fw-bold">${data?.nom}</div>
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
              <div class="fw-bold">${data?.nom}</div>
              <div class="text-muted small">${data?.codeIATA} - ${data?.ville}</div>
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
              <div class="fw-bold">${data?.modele}</div>
              <div class="text-muted small">${data?.constructeur} (${data?.codeType})</div>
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
            <div class="fw-bold">Planifié Arrivée : ${this.dateUtils.formatTime(row?.heurePlanifieeArrivee)}</div>
            <div class="fw-bold">Réel Arrivée: ${this.dateUtils.formatTime(row?.heureReelleArrivee)}</div>
          </div>
        `
      },
        {
    title: 'Date Vol (brute)',
    data: 'dateVol',
    visible: false, // cachée mais présente dans le data
  },
{
  title: 'Date du vol',
  data: 'dateVol',
    orderable: true,

  className: 'text-center',
  render: (data: string) => {
    const date = new Date(data);
    return `
      <div>
        <span>${date.toLocaleDateString('fr-FR')}</span>
      </div>
    `;
  }
}

    ],
   
  drawCallback: () => {
  // Déplacer la fonction handleFallbackLogo en haut pour qu'elle soit accessible
  const handleFallbackLogo = (container: HTMLElement, compagnieName: string) => {
    const initial = compagnieName ? compagnieName.charAt(0).toUpperCase() : '?';
    container.innerHTML = `
      <div class="initial-fallback d-flex align-items-center justify-content-center w-100 h-100">
        <span class="fs-5 fw-bold text-muted">${initial}</span>
      </div>
    `;
    container.style.backgroundColor = '#e9ecef';
  };

  const loadLogo = (element: Element) => {
    const img = element as HTMLImageElement;
    const filename = img.getAttribute('data-filename');
    const compagnieName = img.getAttribute('data-compagnie')?.trim() || '';
    const container = document.createElement('div');
    
    container.className = 'logo-container d-flex align-items-center justify-content-center me-3';
    container.style.width = '350px';
    container.style.height = '80px';
    container.style.backgroundColor = '#f8f9fa';
    container.style.borderRadius = '8px';
    // container.style.border = '1px solid #dee2e6';
    container.style.overflow = 'hidden';

    if (!filename) {
      const initial = compagnieName ? compagnieName.charAt(0).toUpperCase() : '?';
      container.innerHTML = `
        <div class="initial-circle d-flex align-items-center justify-content-center w-100 h-100">
          <span class="fs-5 fw-bold text-primary">${initial}</span>
        </div>
      `;
      img.replaceWith(container);
      return;
    }

    this.apiService1.getLogo(filename).subscribe({
      next: (blob) => {
        const objectUrl = URL.createObjectURL(blob);
        const logoImg = document.createElement('img');
        logoImg.className = 'airline-logo';
        logoImg.style.maxWidth = '50%';
        logoImg.style.maxHeight = '100%';
        logoImg.style.objectFit = 'contain';
        
        logoImg.onload = () => {
          URL.revokeObjectURL(objectUrl);
          if (logoImg.naturalWidth < 50 || logoImg.naturalHeight < 50) {
            handleFallbackLogo(container, compagnieName); // Utilisation directe
          }
        };
        
        logoImg.onerror = () => handleFallbackLogo(container, compagnieName); // Utilisation directe
        logoImg.src = objectUrl;
        container.appendChild(logoImg);
        img.replaceWith(container);
      },
      error: (err) => {
        console.error('Erreur de chargement du logo:', err);
        handleFallbackLogo(container, compagnieName); // Utilisation directe
        img.replaceWith(container);
      }
    });
  };

  document.querySelectorAll('img.secure-logo').forEach(loadLogo);
},
    
    // Remplacement de l'URL externe par une configuration interne en français

    
    // Options supplémentaires pour améliorer les performances
 
}}


  editVol(id: number): void {
    // Implement edit functionality
  }

  deleteVol(id: number): void {
    // Implement delete functionality
  }
    delete(id: number) {

   
  }

envoyerMessageMvt(): void {
  const message = this.filterForm.get('messageMvt')?.value;

  if (!message) return;

  this.isSending = true;

  this.volService.sendMvtMessage({ message }).subscribe({
    next: (res) => {
      console.log("✅ MVT Response", res);
      alert(`✅ ${res.operation === 'CREATION' ? 'Nouveau vol ajouté' : 'Vol mis à jour'} : ${res.vol.code}`);
      this.isSending = false;
      this.filterForm.get('messageMvt')?.reset();
      this.loadVols();
    },
    error: (err) => {
      console.error('❌ Erreur lors de l\'envoi du message MVT', err);

      let errorMessage = 'Une erreur est survenue lors du traitement du message MVT.';
      if (err?.error?.error && err?.error?.code) {
        errorMessage = `⛔ ${err.error.error} (Code: ${err.error.code})`;
      }

      this.dialog.open(ErrorDialogComponent, {
        data: { message: errorMessage }
      });

      this.isSending = false;
    }
  });
}
formatMvtData(vol: any): any {
  return {
    code: vol.code ?? 'Code inconnu',
    compagnie: vol.compagnie?.nom?.trim() || 'Compagnie inconnue',
    avion: vol.avion?.modele?.trim() || 'Modèle non défini',
    aeroportDepart: vol.aeroportDepart?.nom?.trim() || 'Aéroport départ inconnu',
    aeroportArrivee: vol.aeroportArrivee?.nom?.trim() || 'Aéroport arrivée inconnu',
    heurePlanifieeArrivee: this.formatTime(vol.heurePlanifieeArrivee),
    heureReelleArrivee: this.formatTime(vol.heureReelleArrivee),
  };
}

formatTime(dateString: string | null): string {
  if (!dateString) return '—';
  const date = new Date(dateString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); // ex: "14:19"
}

}