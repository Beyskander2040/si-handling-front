import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Config } from 'datatables.net';
import { AvionDTO, AvionServiceTest } from '../Service/avion-service-test';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { SweetAlertOptions } from 'sweetalert2';
import { FormControl, NgForm } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-avions-listing',
  templateUrl: './avions-listing.component.html',
  styleUrls: ['./avions-listing.component.scss'],
  standalone: false

})
export class AvionsListingComponent implements   OnInit, AfterViewInit {

  ngAfterViewInit(): void {
  }

  ngOnInit(): void {
    this.initializeTable();
  }
   isCollapsed1 = false;
  
    isLoading = false;
  
   @ViewChild('noticeSwal')
  noticeSwal!: SwalComponent;

  swalOptions: SweetAlertOptions = {};
    aAvion: Observable<AvionDTO>;
  
  avions:AvionDTO[] = [];
  searchControl = new FormControl('');
    constructor(private apiService:AvionServiceTest,private cdr: ChangeDetectorRef,private router: Router, private route: ActivatedRoute
) { }

    datatableConfig: Config = {};
     reloadEvent: EventEmitter<boolean> = new EventEmitter();
      
    Iavion: AvionDTO = { id: 0, codeType: '',constructeur:'',modele:'',capacitePassagers:0,capaciteFret:0,distanceMax:0,vitesseCroisiere:0,envergure:0,longueur:0,certificationIcao:'',moteurType:'',nombreMoteurs:0,statut:'',immatriculation:''};
        @ViewChild('formModal') formModal: TemplateRef<any>;
isBasicInfoCollapsed = false;
  isCapacityCollapsed = false;
  isPerformanceCollapsed = false;
  isDimensionsCollapsed = false;
  isEngineCollapsed = false;
  isStatusCollapsed = false;

  initializeTable(): void {
  this.datatableConfig = {
    serverSide: false,
    ajax: (dataTablesParameters: any, callback) => {
      this.apiService.getAllAvions().subscribe(resp => {
        callback({
          data: resp,
          recordsTotal: resp.length,
          recordsFiltered: resp.length
        });
      });
    },

    columns: [
      { 
        title: 'Code Type', 
        data: 'codeType',
        className: 'text-center',
        render: (data) => `<strong>${data}</strong>`
      },
        { 
        title: 'immatriculation', 
        data: 'immatriculation',
        className: 'text-center',
        render: (data) => `<strong>${data}</strong>`
      },
      { 
        title: 'Constructeur', 
        data: 'constructeur',
        className: 'text-center'
      },
      { 
        title: 'Modèle', 
        data: 'modele',
        className: 'text-center'
      },
      { 
        title: 'Passagers', 
        data: 'capacitePassagers',
        className: 'text-center',
        render: (data) => `<span class="badge badge-light-primary">${data}</span>`
      },
      { 
        title: 'Capacité Fret', 
        data: 'capaciteFret',
        className: 'text-center',
        render: (data) => data ? `<span class="badge badge-light-info">${data} t</span>` : 'N/A'
      },  
      // { 
      //   title: 'Distance Max', 
      //   data: 'distanceMax',
      //   className: 'text-center',
      //   render: (data) => data ? `${data} km` : 'N/A'
      // },  
      // { 
      //   title: 'Vitesse Croisière', 
      //   data: 'vitesseCroisiere',
      //   className: 'text-center',
      //   render: (data) => data ? `${data} km/h` : 'N/A'
      // },  
      { 
        title: 'Envergure', 
        data: 'envergure',
        className: 'text-center',
        render: (data) => data ? `${data} m` : 'N/A'
      },  
      { 
        title: 'Longueur', 
        data: 'longueur',
        className: 'text-center',
        render: (data) => data ? `${data} m` : 'N/A'
      },  
      { 
        title: 'Certification ICAO', 
        data: 'certificationIcao',
        className: 'text-center',
        render: (data) => `<span class="badge badge-light-dark">${data}</span>`
      },  
      // { 
      //   title: 'Type Moteur', 
      //   data: 'moteurType',
      //   className: 'text-center',
      //   render: (data) => {
      //     const types: {[key: string]: string} = {
      //       'turbofan': 'Turbofan',
      //       'turboprop': 'Turboprop',
      //       'piston': 'Piston',
      //       'electric': 'Électrique'
      //     };
      //     return types[data] || data;
      //   }
      // },  
      // { 
      //   title: 'Nb Moteurs', 
      //   data: 'nombreMoteurs',
      //   className: 'text-center',
      //   render: (data) => `<span class="badge badge-light-warning">${data}</span>`
      // },  
      // { 
      //   title: 'Statut',
      //   data: 'statut',
      //   className: 'text-center',
      //   render: (data: any) => {
      //     const color = data === 'ACTIF' ? 'success' : 'danger';
      //     const text = data === 'ACTIF' ? 'Actif' : 'Inactif';
      //     return `<span class="badge badge-${color} px-3 py-2">${text}</span>`;
      //   }
      // },
   
    ],

    
  };
}
 onSubmit(event: Event, myForm: NgForm) {
      event.preventDefault();
    
      if (myForm && myForm.invalid) {
        return;
      }
    
      this.isLoading = true;
    
      const successAlert: SweetAlertOptions = {
        icon: 'success',
        title: 'Success!',
        text: (this.Iavion.id != null && this.Iavion.id > 0)
         ? 'Profile updated successfully!'
         : 'Profile created successfully!',
      };
    
      const errorAlert: SweetAlertOptions = {
        icon: 'error',
        title: 'Error!',
        text: '',
      };
    
      const completeFn = () => {
        this.isLoading = false;
      };
    
   const updateFn = () => {
   this.apiService.updateAvion(this.Iavion.id, this.Iavion).subscribe({
        next: () => {
          this.showAlert(successAlert);
          this.reloadEvent.emit(true);
        },
        error: (error) => {
          errorAlert.text = this.extractText(error.error);
          this.showAlert(errorAlert);
          this.isLoading = false;
        },
        complete: completeFn,
      });
    };

  

    
 const createFn = () => {
  this.apiService.createAvion(this.Iavion).subscribe({
        next: () => {
          this.showAlert(successAlert);
          this.reloadEvent.emit(true);
        },
        error: (error) => {
          errorAlert.text = this.extractText(error.error);
          this.showAlert(errorAlert);
          this.isLoading = false;
        },
        complete: completeFn,
      });
    };
    const isUpdate = this.Iavion.id !== null && this.Iavion.id > 0;

      if (isUpdate) {
        updateFn();
      } else {
        createFn();
      }
    }

extractText(obj: any): string {
      var textArray: string[] = [];
  
      for (var key in obj) {
        if (typeof obj[key] === 'string') {
          // If the value is a string, add it to the 'textArray'
          textArray.push(obj[key]);
        } else if (typeof obj[key] === 'object') {
          // If the value is an object, recursively call the function and concatenate the results
          textArray = textArray.concat(this.extractText(obj[key]));
        }
      }
  
      // Use a Set to remove duplicates and convert back to an array
      var uniqueTextArray = Array.from(new Set(textArray));
  
      // Convert the uniqueTextArray to a single string with line breaks
      var text = uniqueTextArray.join('\n');
  
      return text;
    }
    
  showAlert(swalOptions: SweetAlertOptions) {
    let style = swalOptions.icon?.toString() || 'success';
    if (swalOptions.icon === 'error') {
      style = 'danger';
    }
    this.swalOptions = Object.assign({
      buttonsStyling: false,
      confirmButtonText: "Ok, got it!",
      customClass: {
        confirmButton: "btn btn-" + style
      }
    }, swalOptions);
    this.cdr.detectChanges();
    this.noticeSwal.fire();
  }

create() {
    this.Iavion ={ id: null, codeType: '',constructeur:'',modele:'',capacitePassagers:0,capaciteFret:0,distanceMax:0,vitesseCroisiere:0,envergure:0,longueur:0,certificationIcao:'',moteurType:'',nombreMoteurs:0,statut:'',immatriculation:''};
    }
onDetail($event: number) {
throw new Error('Method not implemented.');
}
  edit(id: number) {
    this.aAvion = this.apiService.getAvionById(id);
    this.aAvion.subscribe((avion: AvionDTO) => {
      this.Iavion = avion;
    });
  }
delete(id: number) {
  
    this.apiService.deleteAvion(id).subscribe({
      next: () => {
        this.reloadEvent.emit(true);
      },
      error: (err) => {
        console.error(`Failed to delete avion with ID ${id}. Error:`, err);
      }
    });
}

}
  

