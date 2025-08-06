import { ChangeDetectorRef, Component, EventEmitter, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SweetAlertOptions } from 'sweetalert2';
import { CompagnieAerienneDTO, CompagniesServiceTest } from '../Service/compagnies-service-test';
import { NgForm } from '@angular/forms';
import { Observable } from 'rxjs';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
  standalone: false

})
export class FormComponent implements OnInit {
   reloadEvent: EventEmitter<boolean> = new EventEmitter();
  logoFile: File | null = null;
  aCompagnie: Observable<CompagnieAerienneDTO>;
logosMap: { [key: string]: string } = {};
  swalOptions: SweetAlertOptions = {};

  @ViewChild('noticeSwal')
  noticeSwal!: SwalComponent;

    showForm: boolean = false;

  selectedLogoFile!: File | null;
   isCollapsed1 = false;

  isLoading = false;
  // Single model
  Icomagnie: CompagnieAerienneDTO = { id: 0, nom: '',logo:'',codeIata:'',codeIcao:'' ,pays:'',type:'',adresseOperationnelle:'',statut:'',dateCreationSI:'',remarques:'', contacts: [
  {
    nom: '',
    fonction: '',
    email: '',
    telephone: ''
  }
]};
  isEdit = false;
  id!: number;
    isEditMode = false;

  logoUrl: string | null = null;

  constructor(private apiService: CompagniesServiceTest, private cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

   ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!id;

    if (this.isEditMode && id) {
      this.apiService.getCompagnieById(+id).subscribe((data) => {
        this.Icomagnie = data;
      });
    }
  }

 onFileChange(event: Event) {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    this.logoFile = target.files[0];
  }
}

  addContact() {
    this.Icomagnie.contacts.push({ nom: '', fonction: '', email: '', telephone: '' });
  }

removeContact(index: number) {
  this.Icomagnie.contacts.splice(index, 1);
}

   onSubmit(event: Event, myForm: NgForm) {
    if (myForm.invalid) return;

    this.isLoading = true;
    const successAlert: SweetAlertOptions = {
      icon: 'success',
      title: 'Succès!',
      text: this.Icomagnie.id > 0
        ? 'Compagnie mise à jour avec succès !'
        : 'Compagnie créée avec succès !',
    };

    const errorAlert: SweetAlertOptions = {
      icon: 'error',
      title: 'Erreur!',
      text: '',
    };

    const completeFn = () => (this.isLoading = false);

    const createFn = () => {
      if (!this.logoFile) {
        errorAlert.text = 'Logo requis pour la création.';
        this.showAlert(errorAlert);
        this.isLoading = false;
        return;
      }

      this.apiService.createCompagnie(this.Icomagnie, this.logoFile).subscribe({
        next: () => {
          this.showAlert(successAlert);
          this.router.navigate(['../'], { relativeTo: this.route }); // 🔁 Redirection après création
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
        errorAlert.text = 'Logo requis.';
        this.showAlert(errorAlert);
        this.isLoading = false;
        return;
      }

      this.apiService.updateCompagnie(this.Icomagnie, this.logoFile).subscribe({
        next: () => {
          this.showAlert(successAlert);
         this.router.navigate(['/apps/companies']); // 🔁 Redirection après MAJ
        },
        error: (error) => {
          errorAlert.text = this.extractText(error.error);
          this.showAlert(errorAlert);
          this.isLoading = false;
        },
        complete: completeFn,
      });
    };

    this.Icomagnie.id > 0 ? updateFn() : createFn();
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