import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie, InvitationServiceService } from '../Service/invitation-service.service';

@Component({
  selector: 'app-invitation-add',
  templateUrl: './invitation-add.component.html',
  styleUrls: ['./invitation-add.component.scss'],
  standalone:false
})
export class InvitationAddComponent implements OnInit {
  invitationForm!: FormGroup;
categories = Object.values(Categorie); 
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private invitationService: InvitationServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.invitationForm = this.fb.group({
      nomInvite: ['', Validators.required],
      emailInvite: ['', [Validators.required, Validators.email]],
      categorie: ['', Validators.required],
      dateExpiration: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.invitationForm.invalid) return;

    this.invitationService.createConvention(this.invitationForm.value)
      .subscribe({
        next: () => {
          alert('Invitation créée avec succès !');
          this.router.navigate(['/apps/SalonVIP/invitations']);
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = 'Erreur lors de la création de l’invitation';
        }
      });
  }
} {

}
