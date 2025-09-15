import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ConventionDto, ConventionService, OrganisationDto } from '../Service/ConventionService';
import { ActivatedRoute, Router } from '@angular/router';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-convention-update',
  templateUrl: './convention-update.component.html',
  styleUrls: ['./convention-update.component.scss'],
  standalone:false
})
export class ConventionUpdateComponent {
 organisationForm!: FormGroup;
  logoFile?: File;
  organisationId!: number;
  loading = false;
  errorMessage = '';
  

  constructor(
    private fb: FormBuilder,
    private conventionService: ConventionService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.organisationId = Number(this.route.snapshot.paramMap.get('id'));
console.log('Organisation ID:', this.organisationId);

    // Initialiser le formulaire
    this.organisationForm = this.fb.group({
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      nombrePassagersAutorises: [0, [Validators.required, Validators.min(0)]],
      logoFile: [null]
    });

    // Charger les données existantes
    this.loadOrganisation();
  }

  loadOrganisation(): void {
    this.conventionService.getConventionById(this.organisationId).subscribe({
      next: (org: OrganisationDto) => {
        this.organisationForm.patchValue({
          nom: org.nom,
          email: org.email,
          nombrePassagersAutorises: org.nombrePassagersAutorises
        });
      },
      error: err => {
        console.error('Erreur chargement organisation', err);
        this.errorMessage = 'Impossible de charger l’organisation';
      }
    });
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.logoFile = file;
    }
  }

 onSubmit(): void {
  if (this.organisationForm.invalid) return;

  this.loading = true;

  const { nom, email, nombrePassagersAutorises } = this.organisationForm.value;

  this.conventionService.updateConvention(
    this.organisationId,
    nom,
    email,
    nombrePassagersAutorises,
    this.logoFile
  ).subscribe({
    next: (res) => {
      console.log('Organisation mise à jour:', res);
      this.loading = false;
      this.router.navigate(['/apps/SalonVIP/conventions']);
    },
    error: (err) => {
      console.error('Erreur mise à jour', err);
      this.errorMessage = 'Erreur lors de la mise à jour';
      this.loading = false;
    }
  });
}

}