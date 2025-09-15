import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { ConventionDto, ConventionService, OrganisationDto,  } from '../Service/ConventionService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-convention-create',
  templateUrl: './convention-create.component.html',
  styleUrls: ['./convention-create.component.scss'],
  standalone:false
})
export class ConventionCreateComponent   {
  organisation: OrganisationDto = {
    nom: '',
    email: '',
    nombrePassagersAutorises: 0,
    logoUrl: ''
  };

  logoPreview: string | ArrayBuffer | null = null;
  constructor(
    private fb: FormBuilder,
    private conventionService: ConventionService,
    private router: Router
  ) {}

 onLogoSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.organisation.logo = file;

      // Aperçu du logo
      const reader = new FileReader();
      reader.onload = e => this.logoPreview = reader.result;
      reader.readAsDataURL(file);
    }
  }

  // Soumission du formulaire
  createOrganisation(form: NgForm) {
    if (form.invalid) return;

    this.conventionService.createOrganisation(this.organisation).subscribe({
      next: (res) => {
        alert(`Organisation "${res.nom}" créée avec succès !`);
        form.resetForm();
        this.logoPreview = null;
        this.router.navigate(['/apps/SalonVIP/conventions']);

      },
      error: (err) => {
        console.error('Erreur création organisation', err);
        alert('Erreur lors de la création de l\'organisation.');
      }
    });
  }
}