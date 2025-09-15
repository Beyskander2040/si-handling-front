import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ValiderConventionService } from './Service/valider-convention.service';

@Component({
  selector: 'app-valider-convention',
  templateUrl: './valider-convention.component.html',
  styleUrls: ['./valider-convention.component.scss'],
  standalone:false
})
export class ValiderConventionComponent {
   invitationForm: FormGroup;
  message: string = '';
  erreur: string = '';

  constructor(private fb: FormBuilder, private invitationService: ValiderConventionService, private cdr: ChangeDetectorRef
 ) {
    this.invitationForm = this.fb.group({
      code: ['', Validators.required]
    });
  }

  onSubmit() {
    this.message = '';
    this.erreur = '';

    if (this.invitationForm.invalid) return;

    const code = this.invitationForm.value.code;
this.invitationService.validerInvitation(code).subscribe({
  next: (res) => {
    this.message = res;  
    this.erreur = '';
    this.cdr.detectChanges(); // force l'affichage immédiat
  },
  error: (err) => {
    this.erreur = err.error || 'Erreur inconnue';
    this.message = '';
    this.cdr.detectChanges(); // force l'affichage immédiat
  }
});
}

}
