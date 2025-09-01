import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ValiderInvitationService } from '../Service/valider-invitation.service';

@Component({
  selector: 'app-valider-invitation',
  templateUrl: './valider-invitation.component.html',
  styleUrls: ['./valider-invitation.component.scss'],
  standalone:false
})
export class ValiderInvitationComponent {
 invitationForm: FormGroup;
  message: string = '';
  erreur: string = '';

  constructor(private fb: FormBuilder, private invitationService: ValiderInvitationService, private cdr: ChangeDetectorRef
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
