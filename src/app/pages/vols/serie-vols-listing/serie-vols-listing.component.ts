import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { SweetAlertOptions } from 'sweetalert2';
import { SerieVolDTO, TypeVol, VoltestService } from '../Service/voltest.service';
import { FormControl, NgForm } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Config } from 'datatables.net';
import { CompagniesServiceTest } from '../../compagnies/Service/compagnies-service-test';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AererportservicetestService } from '../../aereport/Service/aererportservicetest.service';
import { AvionServiceTest } from '../../type-avion/Service/avion-service-test';
import { DateUtilsService } from '../Service/DateUtilsService';
import { CommonModule, DatePipe } from '@angular/common';
import { Subject } from 'rxjs';
import { NgZone } from '@angular/core'; // Ajoute ça dans les imports
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ImportResultDialogComponent } from '../import-result-dialog/import-result-dialog.component';
import { LoadingDialogComponent } from '../loading-dialog/loading-dialog.component';

@Component({
  selector: 'app-serie-vols-listing',
  templateUrl: './serie-vols-listing.component.html',
  styleUrls: ['./serie-vols-listing.component.scss'],
   providers: [
    DateUtilsService
  ],
  standalone: false
})

export class SerieVolsListingComponent implements   OnInit, AfterViewInit {

aereports: any[] = [];
selectedAereportId: number | null = null;
  
  joursMap: { [key: string]: number } = {
  LUNDI: 1,
  MARDI: 2,
  MERCREDI: 3,
  JEUDI: 4,
  VENDREDI: 5,
  SAMEDI: 6,
  DIMANCHE: 7
};
formatHeure(heure: string): string {
  // Si l'heure est déjà au format hh:mm:ss, on ne fait rien
  if (heure.match(/^\d{2}:\d{2}:\d{2}$/)) return heure;

  // Si l'heure est au format hh:mm, on ajoute :00
  if (heure.match(/^\d{2}:\d{2}$/)) return `${heure}:00`;

  // Sinon, retourne l'heure telle quelle
  return heure;
}
 selectedFile: File | null = null;
  importStatus: string = '';
importDetails: string[] = [];

onSerieVolSubmit(event: Event, form: NgForm) {
  event.preventDefault();

  if (form.invalid) {
    this.showErrorAlert('Veuillez remplir tous les champs obligatoires');
    return;
  }

  this.isLoading = true;

  // Conversion des jours texte => entiers
  const joursSemaineConverted = this.iserieVol.joursSemaine.map(
    (jour: string) => this.joursMap[jour.toUpperCase()]
  );

  const requestPayload = {
    id: this.iserieVol.id,
    codeVol: this.iserieVol.codeVol,
    compagnieId: this.iserieVol.compagnie.id,
    aeroportDepartId: this.iserieVol.aeroportDepart?.id ?? null,
    aeroportArriveeId: this.iserieVol.aeroportArrivee?.id ?? null,
    typeAvionId: this.iserieVol.avion?.id ?? null,
    joursSemaine: joursSemaineConverted,
    dateDebut: this.iserieVol.dateDebut,
    dateFin: this.iserieVol.dateFin,
   heureDepart: this.formatHeure(this.iserieVol.heureDepart),
  heureArrivee: this.formatHeure(this.iserieVol.heureArrivee),
    commentaires: this.iserieVol.commentaires
  };

  const isNew = !this.iserieVol.id;
  const apiCall = isNew 
    ? this.apiService.addSerieVol(requestPayload)
    : this.apiService.updateSerieVol(this.iserieVol.id, requestPayload);

  apiCall.subscribe({
    next: (response) => {
      this.isLoading = false;
      this.showSuccessAlert(
        isNew ? 'Série de vols créée avec succès' : 'Série de vols mise à jour avec succès'
      );
      this.reloadEvent.emit(true);
      this.modalService.dismissAll();
    },
    error: (err) => {
      this.isLoading = false;
      console.error('Erreur:', err);
      this.showErrorAlert(
        this.getErrorMessage(err, isNew)
      );
    }
  });
}
private getErrorMessage(err: any, isNew: boolean): string {
  if (err.status === 500 && err.error.includes('Unrecognized field')) {
    return "Erreur de format des données envoyées au serveur";
  }
  return `Erreur ${isNew ? 'lors de la création' : 'lors de la mise à jour'}: ${err.error?.message || err.message || 'Erreur serveur'}`;
}
// Méthodes d'aide pour les alertes
private showSuccessAlert(message: string) {
  this.swalOptions = {
    icon: 'success',
    title: 'Succès',
    text: message,
    timer: 3000
  };
  this.noticeSwal.fire();
}
private showErrorAlert(message: string) {
  this.swalOptions = {
    icon: 'error',
    title: 'Erreur',
    text: message
  };
  this.noticeSwal.fire();
}
delete(id: number) {
    console.log(`Attempting to delete serievols with ID: ${id}`);
  
    this.apiService.deleteSerieVol(id).subscribe({
      next: () => {
        console.log(`serievol with ID ${id} deleted successfully.`);
      this.reloadEvent.emit(true);
      },
      error: (err) => {
        console.error(`Failed to serievols with ID ${id}. Error:`, err);
      }
    });}
edit($event: number) {
throw new Error('Method not implemented.');
}
create() {
  this.router.navigate(['create'], { relativeTo: this.route });

}
async loadFormData() {
  try {
    // Charger en parallèle
    const [compagnies, aeroports, avions] = await Promise.all([
      this.apiService1.getAllCompagnies().toPromise(),
      this.apiService2.getAllAeroports().toPromise(),
      this.apiService3.getAllAvions().toPromise()
    ]);
    
    this.compagnies = compagnies || [];
    this.aeroports = aeroports || [];
    this.avions = avions || [];
  } catch (error) {
    console.error('Erreur lors du chargement des données:', error);
    this.compagnies = [];
    this.aeroports = [];
    this.avions = [];
  }
}
@ViewChild('serieVolModal') serieVolModal: TemplateRef<any>;


   ngOnInit(): void {
    this.initializeTable();
      this.loadFormData();
        this.apiService2.getAllAeroports().subscribe((data) => {
    this.aereports = data;
  });
  } 
   ngAfterViewInit(): void {
    this.initializeTable();
  }
datatableInstance: any;

   isCollapsed1 = false;
  
    isLoading = false;
  
   @ViewChild('noticeSwal')
  noticeSwal!: SwalComponent;
  swalOptions: SweetAlertOptions = {};

  // serievols:SerieVolDTO = [];

  searchControl = new FormControl('');

    constructor(private dialog: MatDialog,
        private dateUtils: DateUtilsService,
      private apiService3:AvionServiceTest,
      private apiService2:AererportservicetestService,
      private apiService1: CompagniesServiceTest,
      private apiService:VoltestService,
      private cdr: ChangeDetectorRef,
      private router: Router, 
      private route: ActivatedRoute,
       private zone: NgZone,
      private modalService: NgbModal){}
    datatableConfig: Config = {};
      reloadEvent: EventEmitter<boolean> = new EventEmitter();
      seriesVol1: SerieVolDTO[] = [];

iserieVol: SerieVolDTO = {
  id: 0,
  codeVol: '',
  compagnie: {
    id: 0, nom: '', logo: '', codeIata: '', codeIcao: '', pays: '', type: '',adresseOperationnelle: '', statut: '', dateCreationSI: '', remarques: '', contacts: []
  },
  aeroportDepart: { id: 0, nom: '', codeIATA: '', ville: '', pays: '' ,terminaux:[
 { id: null, nom: '' } 
    ]},
  aeroportArrivee: { id: 0, nom: '', codeIATA: '', ville: '', pays: '',terminaux:[
 { id: null, nom: '' } 
    ] },
  avion: { id: 0, codeType: '', constructeur: '', modele: '', capacitePassagers: 0, capaciteFret: 0,distanceMax: 0, vitesseCroisiere: 0, envergure: 0, longueur: 0,certificationIcao: '', moteurType: '', nombreMoteurs: 0, statut: '',immatriculation:''
  },
  joursSemaine: [],
  dateDebut: '',
  dateFin: '',
  heureDepart: '',
  heureArrivee: '',
  statut: '',
 typeVol: [TypeVol.J],  
 
  commentaires: ''
};
isBasicInfoCollapsed = false;
  isCapacityCollapsed = false;
  isPerformanceCollapsed = false;
  isDimensionsCollapsed = false;
  isEngineCollapsed = false;
  isStatusCollapsed = false;
  isAirportsCollapsed= false;
  isScheduleCollapsed= false;
  isAirplaneCollapsed= false;
  isDaysCollapsed= false;
  compagnies: any[] = []; 
  aeroports: any[] = []; 
  avions: any[] = [];
  joursSemaine: string[] = ['LUNDI', 'MARDI', 'MERCREDI', 'JEUDI', 'VENDREDI', 'SAMEDI', 'DIMANCHE'];
dtTrigger: Subject<any> = new Subject<any>();
        @ViewChild('formModal') formModal: TemplateRef<any>;
toggleJourSemaine(day: string): void {
  const index = this.iserieVol.joursSemaine.indexOf(day);
  if (index === -1) {
    this.iserieVol.joursSemaine.push(day);
  } else {
    this.iserieVol.joursSemaine.splice(index, 1);
  }
}
initializeTable(): void {
  // 👉 Détruire l'ancien DataTable s'il existe déjà
  if (this.datatableInstance) {
    this.datatableInstance.destroy();
    this.datatableInstance = null;
    $('#seriesTable').empty(); // Vide le contenu HTML pour repartir proprement
  }

  this.datatableConfig = {
    serverSide: false,
    processing: true,

    ajax: (dataTablesParameters: any, callback) => {
      this.apiService.getAllSerieVols().subscribe(resp => {
        callback({
          data: resp,
          recordsTotal: resp.length,
          recordsFiltered: resp.length
        });
      });
    },

    columns: [
      {
        title: 'Code Vol',
        data: 'codeVol',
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
                   width="150"
                   height="80"
                   style="object-fit: contain; margin-right: 0.75rem;"
                   data-compagnie="${data.nom || ''}"/>
              <span>${data.nom || ''}</span>
            </div>
          `;
        }
      },
      {
        title: 'Départ',
        data: 'aeroportDepart',
        className: 'text-center',
        render: (data) => {
          return `
            <div>
              <div class="fw-bold">${data.nom}</div>
              <div class="text-muted">${data.codeIATA} - ${data.ville}</div>
            </div>
          `;
        }
      },
      {
        title: 'Arrivée',
        data: 'aeroportArrivee',
        className: 'text-center',
        render: (data) => {
          return `
            <div>
              <div class="fw-bold">${data.nom}</div>
              <div class="text-muted">${data.codeIATA} - ${data.ville}</div>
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
              <div class="text-muted">${data?.constructeur} (${data?.codeType})</div>
            </div>
          `;
        }
      },
      {
        title: 'Jours',
        data: 'joursSemaine',
        className: 'text-center',
        render: (data: string[]) => {
          const dayAbbreviations: { [key: string]: string } = {
            'LUNDI': 'Lun',
            'MARDI': 'Mar',
            'MERCREDI': 'Mer',
            'JEUDI': 'Jeu',
            'VENDREDI': 'Ven',
            'SAMEDI': 'Sam',
            'DIMANCHE': 'Dim'
          };
          return data.map(day =>
            `<span class="badge badge-light-primary me-1">${dayAbbreviations[day] || day}</span>`
          ).join('');
        }
      },
      {
        title: 'Période',
        data: null,
        className: 'text-center',
        render: (data, type, row) => {
          return `
            <div>
              <div>${this.formatDate(row.dateDebut)}</div>
              <div class="text-muted">au</div>
              <div>${this.formatDate(row.dateFin)}</div>
            </div>
          `;
        }
      },
      // {
      //   title: 'Commentaires',
      //   data: 'commentaires',
      //   className: 'text-left',
      //   width: '200px'
      // }
    ],

    drawCallback: () => {
      const loadLogo = (img: HTMLImageElement) => {
        const filename = img.getAttribute('data-filename');
        if (!filename) {
          const compagnieName = img.getAttribute('data-compagnie') || '';
          const initial = compagnieName.charAt(0).toUpperCase();
          img.outerHTML = `
            <div class="w-30px h-30px me-3 bg-light rounded d-flex align-items-center justify-content-center">
              <span class="fs-5">${initial}</span>
            </div>
          `;
          return;
        }

        this.apiService1.getLogo(filename).subscribe({
          next: (blob) => {
            const objectUrl = URL.createObjectURL(blob);
            img.onload = () => URL.revokeObjectURL(objectUrl);
            img.src = objectUrl;
            img.classList.add('rounded');
          },
          error: (err) => {
            console.error('Logo loading error:', err);
            const compagnieName = img.getAttribute('data-compagnie') || '';
            const initial = compagnieName.charAt(0).toUpperCase();
            img.outerHTML = `
              <div class="w-30px h-30px me-3 bg-light rounded d-flex align-items-center justify-content-center">
                <span class="fs-5">${initial}</span>
              </div>
            `;
          }
        });
      };

      const logoElements = document.querySelectorAll('img.secure-logo');
      logoElements.forEach((element: Element) => {
        loadLogo(element as HTMLImageElement);
      });
    },

    // language: {
    //   url: '//cdn.datatables.net/plug-ins/1.10.21/i18n/French.json'
    // }
  };

  setTimeout(() => {
    this.datatableInstance = $('#seriesTable').DataTable(this.datatableConfig);
  }, 0);
}



// Helper function to format dates (add this to your component)
formatDate(dateString: string): string {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR');
}
onDetail(id: number): void {
  console.log(id)
  this.router.navigate(['./', id], { relativeTo: this.route });
}
 onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file && this.isExcelFile(file)) {
      this.selectedFile = file;
      this.importStatus = '';
    } else {
      this.importStatus = '❌ Veuillez sélectionner un fichier Excel valide (.xlsx)';
    }
  }
    isExcelFile(file: File): boolean {
    return file.name.endsWith('.xlsx');
  }

// resetDataTable(): void {
//   if (this.datatableInstance) {
//     this.datatableInstance.destroy();
//     this.datatableInstance = null;
//     $('#dataTable').empty(); // Nettoie l'ancien contenu
//   }
// }
onImport(): void {
  if (!this.selectedFile) {
    alert('⚠️ Veuillez sélectionner un fichier');
    return;
  }

  if (!this.selectedAereportId) {
    alert('⚠️ Veuillez sélectionner un aéroport d’arrivée.');
    return;
  }

  // 1. Ouvrir le dialogue de chargement
  const loadingDialogRef = this.dialog.open(LoadingDialogComponent, {
    disableClose: true,
    panelClass: 'transparent-dialog', // facultatif pour styliser
  });

  // 2. Lancer la requête
  this.apiService.importSeriesFromExcel(this.selectedFile, this.selectedAereportId).subscribe({
    next: (res) => {
      loadingDialogRef.close(); // 3. Fermer la boîte de chargement

      this.dialog.open(ImportResultDialogComponent, {
        data: {
          lignesEnregistrees: res.lignesEnregistrees,
          lignesIgnorees: res.lignesIgnorees,
          lignesTraitees: res.lignesTraitees,
          erreurs: res.erreurs || []
        }
      });
    },
    error: (err) => {
      loadingDialogRef.close(); // 3. Fermer aussi en cas d’erreur
      console.error('Erreur d’importation :', err);
      alert(`❌ ERREUR D'IMPORTATION\n${err?.message || 'Une erreur inconnue est survenue.'}`);
    }
  });
}


  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
}

