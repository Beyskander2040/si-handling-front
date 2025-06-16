import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnInit, ViewChild } from '@angular/core';
import { CompagnieAerienneDTO, CompagniesServiceTest } from '../Service/compagnies-service-test';
import { ActivatedRoute, Router } from '@angular/router';
import { SweetAlertOptions } from 'sweetalert2';
import { NgForm } from '@angular/forms';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';

@Component({
  selector: 'app-compagnie-details',
  templateUrl: './compagnie-details.component.html',
  styleUrls:[ './compagnie-details.component.scss'],
    standalone: false
})
export class CompagnieDetailsComponent implements OnInit, AfterViewInit {
  isCollapsed: boolean;
  showContactModal = false;
  isLoading = false;
  @ViewChild('noticeSwal')
  noticeSwal!: SwalComponent;
  selectedCompany: CompagnieAerienneDTO | null = null;
editMode = false;
logoUrl: string | null = null;       // to show the image in <img>
logoFile: File | null = null;        // to send if a new file is selected
existingLogoData: string | null = null;
  Icomagnie: CompagnieAerienneDTO = { id: 0, nom: '',logo:'',codeIata:'',codeIcao:'' ,pays:'',type:'',adresseOperationnelle:'',statut:'',dateCreationSI:'',remarques:'', contacts: [
  {
    nom: '',
    fonction: '',
    email: '',
    telephone: ''
  }
]};  
  swalOptions: SweetAlertOptions = {};


  reloadEvent: EventEmitter<boolean> = new EventEmitter();

 constructor(
      private profileservice: CompagniesServiceTest,
  private route: ActivatedRoute,
  private router: Router,
  private changeDetectorRef: ChangeDetectorRef ,private apiService: CompagniesServiceTest,
   private cdr: ChangeDetectorRef,
   ) { }

ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  this.profileservice.getCompagnieById(id).subscribe((res: CompagnieAerienneDTO) => {
    this.Icomagnie = res;
this.changeDetectorRef.markForCheck();

    // Appelle le chargement du logo même si logo est vide, pour déboguer
    this.tryLoadLogo();
  });
}
tryLoadLogo(): void {
  console.log('Tentative de chargement du logo:', this.Icomagnie.logo);

  if (!this.Icomagnie.logo) {
    console.warn('Aucun logo défini !');
    return;
  }

  this.apiService.getLogo(this.Icomagnie.logo).subscribe(blob => {
    const reader = new FileReader();
    reader.onload = () => {
      this.logoUrl = reader.result as string;
      console.log('Logo chargé après refresh:', this.logoUrl);
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(blob);
  }, error => {
    console.error('Erreur lors du chargement du logo', error);
  });
}

    
  goBack(): void {
  window.history.back();
}
toggleEditMode(): void {
  this.editMode = !this.editMode;
}

cancelEdit(): void {
  this.editMode = false;
  // Add logic to revert changes if needed
}

// getLogoUrl(filename: string): void {
//   this.apiService.getLogo(filename).subscribe(blob => {
//     const reader = new FileReader();
//     reader.onload = () => {
//       this.logoUrl = reader.result as string;
//       console.log('Logo chargé après refresh:', this.logoUrl);
//     };
//     reader.readAsDataURL(blob);
//   }, error => {
//     console.error('Erreur lors du chargement du logo', error);
//   });
// }


addContact() {
  this.Icomagnie.contacts.push({ nom: '', fonction: '', email: '', telephone: '' });
}
removeContact(index: number) {
  this.Icomagnie.contacts.splice(index, 1);
}
closeModal(): void {
  this.showContactModal = false;
}
onFileChange(event: Event): void {
  const input = event.target as HTMLInputElement;

  if (input.files && input.files.length > 0) {
    this.logoFile = input.files[0];

    const reader = new FileReader();
    reader.onload = () => {
      this.logoUrl = reader.result as string;
    };
    reader.readAsDataURL(this.logoFile);
  }
}
openContactModal(): void {
  this.selectedCompany = this.Icomagnie; // or any company you want to show
  this.showContactModal = true;
}
openHistory(): void {
  const compagnieId = this.Icomagnie.id;
  if (compagnieId) {
     this.router.navigate(['historique'], { relativeTo: this.route });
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
  // Send logoFile if selected, else fallback to existing filename
  const logoToSend: File | string | null = this.logoFile ? this.logoFile : this.Icomagnie.logo;

  this.apiService.updateCompagnie(this.Icomagnie, logoToSend).subscribe({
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

    ngAfterViewInit(): void {
    }
  
}
 {

}
