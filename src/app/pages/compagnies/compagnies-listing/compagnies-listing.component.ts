import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { IPermissionModel, PermissionService } from 'src/app/_fake/services/permission.service';
import { DataTablesResponse } from '../../profile/services/profile-service';
import { Config } from 'datatables.net';
import { debounceTime, Observable } from 'rxjs';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { SweetAlertOptions } from 'sweetalert2';
import { FormControl, NgForm } from '@angular/forms';
import { CompagnieAerienneDTO, CompagniesServiceTest } from '../Service/compagnies-service-test';

@Component({
  selector: 'app-compagnies-listing',
  templateUrl: './compagnies-listing.component.html',
  styleUrls: ['./compagnies-listing.component.scss'],
    standalone: false

})
export class CompagniesListingComponent implements   OnInit, AfterViewInit, OnDestroy {

  isCollapsed1 = false;

  isLoading = false;

  permissions: DataTablesResponse;

  datatableConfig: Config = {};

  // Reload emitter inside datatable
  reloadEvent: EventEmitter<boolean> = new EventEmitter();
logoFile: File | null = null;
  aCompagnie: Observable<CompagnieAerienneDTO>;

  // Single model
  permission$: Observable<IPermissionModel>;
  Icomagnie: CompagnieAerienneDTO = { id: 0, nom: '',logo:'',codeIata:'',codeIcao:'' ,pays:'',type:'',adresseOperationnelle:'',statut:'',dateCreationSI:'',remarques:'', contacts: [
  {
    nom: '',
    fonction: '',
    email: '',
    telephone: ''
  }
]};
logosMap: { [key: string]: string } = {};

  @ViewChild('noticeSwal')
  noticeSwal!: SwalComponent;

  swalOptions: SweetAlertOptions = {};
  selectedLogoFile!: File | null;
filters = {
  nom: null,
  codeIata: null,
  type: null,
  pays: null,
  statut: null
};
compagnies: CompagnieAerienneDTO[] = [];

searchControl = new FormControl('');

  constructor(private apiService: CompagniesServiceTest, private cdr: ChangeDetectorRef) { }
  ngOnDestroy(): void {
    throw new Error('Method not implemented.');
  }
showContactModal = false;
selectedCompany: CompagnieAerienneDTO | null = null;

closeModal(): void {
  this.showContactModal = false;
  this.selectedCompany = null;
}

ngAfterViewInit(): void {
  setTimeout(() => {
    $(document).on('click', '.view-contact', (event) => {
      const id = $(event.currentTarget).data('id');
      this.apiService.getCompagnieById(id).subscribe({
        next: (company) => {
          this.selectedCompany = company;
          this.showContactModal = true;
          this.cdr.detectChanges(); // Force view update
        },
        error: (err) => console.error('Error fetching contact info:', err)
      });
    });
  }, 0);
}

 ngOnInit(): void {
    this.initializeTable();
  //  this.search(); // Add this to load data on init


  }
initializeTable(): void {
  this.datatableConfig = {
    serverSide: true,
    ajax: (dataTablesParameters: any, callback) => {
      this.apiService.getAllCompagnies().subscribe(resp => {
        callback({
          data: resp,
          recordsTotal: resp.length,
          recordsFiltered: resp.length
        });
      });
    },
    columns: [
      { title: 'Name', data: 'nom' },
      {
        title: 'Logo',
        data: 'logo',
        render: (data: string) => {
          return `<img class="secure-logo" data-filename="${data}" width="120" height="60" />`;
        }
      },
      { title: 'codeIata', data: 'codeIata' },
      { title: 'codeIcao', data: 'codeIcao' },
      { title: 'pays', data: 'pays' },
      { title: 'type', data: 'type' },
      { title: 'adresseOperationnelle', data: 'adresseOperationnelle' },
      { title: 'dateCreation', data: 'dateCreationSI'},
      { title: 'remarques', data: 'remarques' },
      {
  title: 'Contact',
  data: null,
  orderable: false,
render: (data: any, type: any, row: any) => {
  return `<button class="btn btn-primary btn-sm view-contact" data-id="${row.id}">View</button>`;
}  
},
 {
          title: 'Status',
          data: 'statut',
          render: (data: any) => {
            const color = data === 'ACTIF' ? 'success' : 'danger';
            return `<span class="badge badge-light-${color}">${data}</span>`;
          }
        },    ],
    drawCallback: () => {
      const images = document.querySelectorAll('img.secure-logo');
      images.forEach(img => {
        const filename = img.getAttribute('data-filename');
        if (filename) {
          this.apiService.getLogo(filename).subscribe(blob => {
            const objectUrl = URL.createObjectURL(blob);
            img.setAttribute('src', objectUrl);
          }, error => {
            console.error(`Error loading logo ${filename}`, error);
          });
        }
      });
    }
  };
}
search() {
  console.log('Filters:', this.filters);

  const tableElement = $('#yourTableId');
  if ($.fn.dataTable.isDataTable(tableElement)) {
    const table = tableElement.DataTable();
    table.destroy();
    tableElement.empty(); 
  }

  this.datatableConfig = {
    serverSide: true,
    processing: true,
    ajax: (dataTablesParameters: any, callback) => {
      const params = {
        ...dataTablesParameters,
        ...this.filters
      };

      this.apiService.searchCompagnies(params).subscribe({
        next: (resp) => {
          callback({
            data: resp,
            recordsTotal: resp.length,
            recordsFiltered: resp.length
          });
        },
        error: (err) => {
          console.error('Error loading data:', err);
          callback({
            data: [],
            recordsTotal: 0,
            recordsFiltered: 0
          });
        }
      });
    },
    columns: [
      { title: 'Name', data: 'nom' },
      {
        title: 'Logo',
        data: 'logo',
        render: (data: string) => {
          return data ? `<img class="secure-logo" data-filename="${data}" width="120" height="60" />` : '';
        }
      },
      { title: 'codeIata', data: 'codeIata' },
      { title: 'codeIcao', data: 'codeIcao' },
      { title: 'pays', data: 'pays' },
      { title: 'type', data: 'type' },
      { title: 'adresseOperationnelle', data: 'adresseOperationnelle' },
      { title: 'dateCreation', data: 'dateCreationSI' },
      { title: 'remarques', data: 'remarques' },
      {
        title: 'Contact',
        data: null,
        orderable: false,
        render: (data: any, type: any, row: any) => {
          return `<button class="btn btn-primary btn-sm view-contact" data-id="${row.id}">View</button>`;
        }  
      },
      {
        title: 'Status',
        data: 'statut',
        render: (data: any) => {
          const color = data === 'ACTIF' ? 'success' : 'danger';
          return `<span class="badge badge-light-${color}">${data}</span>`;
        }
      }
    ],
    drawCallback: () => {
      const images = document.querySelectorAll('img.secure-logo');
      images.forEach(img => {
        const filename = img.getAttribute('data-filename');
        if (filename) {
          this.apiService.getLogo(filename).subscribe(blob => {
            const objectUrl = URL.createObjectURL(blob);
            img.setAttribute('src', objectUrl);
          }, error => {
            console.error(`Error loading logo ${filename}`, error);
          });
        }
      });
    }
  };

  // Initialize DataTable once
  tableElement.DataTable(this.datatableConfig);
}
  delete(id: number) {
    // this.apiService.deletePermission(id).subscribe(() => {
      // this.reloadEvent.emit(true);
    // });
  }

edit(id: number) {
  this.apiService.getCompagnieById(id).subscribe((compagnie: CompagnieAerienneDTO) => {
    this.Icomagnie = compagnie;
    
  });
}

addContact() {
  this.Icomagnie.contacts.push({ nom: '', fonction: '', email: '', telephone: '' });
}
removeContact(index: number) {
  this.Icomagnie.contacts.splice(index, 1);
}
  create() {
     this.Icomagnie = { id: 0, nom: '',logo:'',codeIata:'',codeIcao:'' ,pays:'',type:'',adresseOperationnelle:'',statut:'',dateCreationSI:'',remarques:'',contacts: [
  {
    nom: '',
    fonction: '',
    email: '',
    telephone: ''
  }
]};
       this.logoFile = null; // reset file input

  }
onLogoSelected(event: Event): void {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files.length > 0) {
    this.selectedLogoFile = input.files[0];
  } else {
    this.selectedLogoFile = null;
  }
}
onFileChange(event: Event) {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    this.logoFile = target.files[0];
  }
}
onSubmit(event: Event, myForm: NgForm) {
  console.log('[onSubmit] Icomagnie ID:', this.Icomagnie.id);

  if (myForm && myForm.invalid) return;
console.log('Form Valid:', myForm.valid);
console.log('Form Values:', myForm.value);
  this.isLoading = true;
  const successAlert: SweetAlertOptions = {
    icon: 'success',
    title: 'Success!',
    text: this.Icomagnie.id > 0 ? 'Compagnie mise à jour avec succès !' : 'Compagnie créée avec succès !'
  };

  const errorAlert: SweetAlertOptions = {
    icon: 'error',
    title: 'Erreur!',
    text: '',
  };

  const completeFn = () => (this.isLoading = false);

  const createFn = () => {
    if (!this.logoFile) {
      console.log('Logo File:', this.logoFile);
      errorAlert.text = 'Logo is required for creation.';
      this.showAlert(errorAlert);
      this.isLoading = false;
      return;
      
    }
    console.log('Calling createCompagnie...');
    console.log('Trying to create compagnie', this.Icomagnie, this.logoFile);

    this.apiService.createCompagnie(this.Icomagnie, this.logoFile).subscribe({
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

  const updateFn = () => {
      if (!this.logoFile) {
      console.log('Logo File:', this.logoFile);
      errorAlert.text = 'Logo is required for creation.';
      this.showAlert(errorAlert);
      this.isLoading = false;
      return;
      
    }
     this.apiService.updateCompagnie(this.Icomagnie, this.logoFile).subscribe({
       next: (res) => {
            console.log('[updateCompagnie] Response:', res);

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

   if (this.Icomagnie.id > 0) {
     updateFn();
   } else {
    createFn();
  }
 }


extractText(obj: any): string {
  var textArray: string[] = [];
  for (var key in obj) {
    if (typeof obj[key] === 'string') {
      textArray.push(obj[key]);
    } else if (typeof obj[key] === 'object') {
      textArray = textArray.concat(this.extractText(obj[key]));
    }
  }
  return Array.from(new Set(textArray)).join('\n');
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
}

