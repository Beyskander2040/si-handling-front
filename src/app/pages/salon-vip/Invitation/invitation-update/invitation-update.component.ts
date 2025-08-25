import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InvitationServiceService } from '../Service/invitation-service.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-invitation-update',
  templateUrl: './invitation-update.component.html',
  styleUrls: ['./invitation-update.component.scss'],
  standalone:false
})
export class InvitationUpdateComponent implements OnInit {
    updateForm!: FormGroup;
  invitationId!: number;

  constructor(
    private fb: FormBuilder,
    private invitationService: InvitationServiceService,
    private route: ActivatedRoute,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.invitationId = Number(this.route.snapshot.paramMap.get('id'));

    this.updateForm = this.fb.group({
      nomInvite: ['', Validators.required],
      emailInvite: ['', [Validators.required, Validators.email]],
      categorie: ['', Validators.required],
      dateExpiration: ['', Validators.required]
    });
       this.invitationService.getInvitationById(this.invitationId).subscribe(invitation => {
      this.updateForm.patchValue(invitation);
    });}
      onSubmit(): void {
    if (this.updateForm.valid) {
      this.invitationService.updateConvention(this.invitationId, this.updateForm.value).subscribe(() => {
        alert('Invitation mise à jour avec succès');
        this.router.navigate(['/apps/SalonVIP/invitations']);
      });
    }
  }
}
