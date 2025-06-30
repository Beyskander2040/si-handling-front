import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { SweetAlertOptions } from 'sweetalert2';
import { AererportservicetestService, AeroportDTO, TerminalDTO } from '../Service/aererportservicetest.service';
import { FormControl, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Config } from 'datatables.net';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-aereportlisting',
  templateUrl: './aereportlisting.component.html',
  styleUrls: ['./aereportlisting.component.scss'],
  standalone: false
})
export class AereportlistingComponent implements   OnInit, AfterViewInit{

  aaereport: Observable<AeroportDTO>;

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
    aereport:AeroportDTO[] = [];
    searchControl = new FormControl('');
    constructor(private apiService:AererportservicetestService,private cdr: ChangeDetectorRef,private router: Router, private route: ActivatedRoute){}

    datatableConfig: Config = {};
    reloadEvent: EventEmitter<boolean> = new EventEmitter();
    @ViewChild('formModal') formModal: TemplateRef<any>;
Iaereport: AeroportDTO = {
  id: null,
  nom: '',
  codeIATA: '',
  ville: '',
  pays: '',
  terminaux: [{ id: null, nom: '' }]
};  terminaux: TerminalDTO[];

  isBasicInfoCollapsed = false;
  isCapacityCollapsed = false;
  isPerformanceCollapsed = false;
  isDimensionsCollapsed = false;
  isEngineCollapsed = false;
  isStatusCollapsed = false;
  isLocationCollapsed=false;
  isTerminalsCollapsed=false;
isCoordinatesCollapsed=false;
statusCollapse=false;
@ViewChild('basicInfoCollapse') basicInfoCollapse!: NgbCollapse;
@ViewChild('locationCollapse') locationCollapse!: NgbCollapse;
@ViewChild('coordinatesCollapse') coordinatesCollapse!: NgbCollapse;
// @ViewChild('statusCollapse') statusCollapse!: NgbCollapse;
initializeTable(): void {
  this.datatableConfig = {
    serverSide: false,
    ajax: (dataTablesParameters: any, callback) => {
      this.apiService.getAllAeroports().subscribe(resp => {
        callback({
          data: resp,
          recordsTotal: resp.length,
          recordsFiltered: resp.length
        });
      });
    },
    columns: [
      { 
        title: 'NOM', 
        data: 'nom',
        className: 'text-start',
        render: (data) => `<strong>${data}</strong>`
      },
      { 
        title: 'CODE', 
        data: 'codeIATA',
        className: 'text-center',
        render: (data) => `<span class="badge badge-light-primary">${data}</span>`
      },
      { 
        title: 'VILLE', 
        data: 'ville',
        className: 'text-start'
      },
      { 
        title: 'PAYS', 
        data: 'pays',
        className: 'text-start'
      },
{
  title: 'Terminaux',
  data: 'terminaux',
  className: 'text-start',
  render: (data) => {
    if (!data || data.length === 0) return '-';
    return data.map((t: any) => `<span class="badge badge-light-info me-1">${t.nom}</span>`).join('');
  }
}
   
   ]}
}
onSubmit(event: Event, myForm: NgForm) {
      event.preventDefault();
    
      if (myForm && myForm.invalid) {
        return;
      }
      if (!this.Iaereport.terminaux || 
        this.Iaereport.terminaux.length === 0 || 
        this.Iaereport.terminaux.some(t => !t.nom?.trim())) {
      this.showAlert({
        icon: 'error',
        title: 'Erreur',
        text: 'Veuillez renseigner au moins un terminal valide'
      });
      return;
    }
      this.Iaereport.terminaux = this.Iaereport.terminaux
      .filter(t => t.nom?.trim() !== '');

      this.isLoading = true;
    
      const successAlert: SweetAlertOptions = {
        icon: 'success',
        title: 'Success!',
 text: (this.Iaereport.id != null && this.Iaereport.id > 0)
         ? 'aereport updated successfully!'
         : 'aereport created successfully!',        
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
   this.apiService.updateAeroport(this.Iaereport.id, this.Iaereport).subscribe({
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
  this.apiService.createAeroport(this.Iaereport).subscribe({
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
    const isUpdate = this.Iaereport.id !== null && this.Iaereport.id > 0;

      if (isUpdate) {
        updateFn();
      } else {
        createFn();
      }
    }

  edit(id: number) {
    this.aaereport = this.apiService.getAeroportById(id);
    this.aaereport.subscribe((aereport: AeroportDTO) => {
      this.Iaereport = aereport;
    });
  }
create() {
  this.Iaereport = {
    id: null,
    nom: '',
    codeIATA: '',
    ville: '',
    pays: '',
    terminaux: [{ id: null, nom: '' }]
  };
}
  delete(id: number) {
    this.apiService.deleteAeroport(id).subscribe(() => {
      this.reloadEvent.emit(true);
    });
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

addTerminal(): void {
  // Initialisation garantie
  if (!this.Iaereport.terminaux) {
    this.Iaereport.terminaux = [];
  }
  this.Iaereport.terminaux.push({ id: null, nom: '' });
}

// Supprimer un terminal
removeTerminal(index: number): void {
  if (this.Iaereport.terminaux && this.Iaereport.terminaux.length > 1) {
    this.Iaereport.terminaux.splice(index, 1);
  }
}
 initTerminals() {
    if (!this.Iaereport.terminaux || this.Iaereport.terminaux.length === 0) {
      this.Iaereport.terminaux = [{ id: null, nom: '' }];
    }
  }


}
