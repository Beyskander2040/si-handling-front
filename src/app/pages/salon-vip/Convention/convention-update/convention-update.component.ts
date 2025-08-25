import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ConventionDto, ConventionService } from '../Service/ConventionService';
import { ActivatedRoute, Router } from '@angular/router';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-convention-update',
  templateUrl: './convention-update.component.html',
  styleUrls: ['./convention-update.component.scss'],
  standalone:false
})
export class ConventionUpdateComponent implements OnInit{
  conventionForm!: FormGroup;
  loading = false;
  submitted = false;
  errorMessage = '';
  conventionId!: number;

  constructor(
    private fb: FormBuilder,
    private conventionService: ConventionService,
    public router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.conventionId = Number(this.route.snapshot.paramMap.get('id'));

    // Initialisation du formulaire
    this.conventionForm = this.fb.group({
      reference: ['', Validators.required],
      organisation: ['', Validators.required],
      dateDebut: ['', Validators.required],
      dateFin: ['', Validators.required],
      active: [true],
      conditionsAcces: this.fb.array([])
    });

    // Charger les données existantes
    this.loadConvention();
  }

  get f() {
    return this.conventionForm.controls;
  }

  get conditionsAcces(): FormArray {
    return this.conventionForm.get('conditionsAcces') as FormArray;
  }

  loadConvention(): void {
    this.conventionService.getConventionById(this.conventionId).subscribe({
      next: (convention: ConventionDto) => {
        this.conventionForm.patchValue({
          reference: convention.reference,
          organisation: convention.organisation,
          dateDebut: convention.dateDebut,
          dateFin: convention.dateFin,
          active: convention.active
        });

        // Initialiser les conditions
        if (convention.conditionsAcces?.length) {
          convention.conditionsAcces.forEach(cond => {
            this.conditionsAcces.push(this.fb.group({
              typeCarte: [cond.typeCarte, Validators.required],
              classeVoyage: [cond.classeVoyage, Validators.required],
              maxInvitationsParJour: [cond.maxInvitationsParJour, [Validators.required, Validators.min(1)]]
            }));
          });
        }
      },
      error: err => {
        console.error('Erreur chargement convention', err);
        this.errorMessage = 'Impossible de charger la convention.';
      }
    });
  }

  addCondition(): void {
    this.conditionsAcces.push(this.fb.group({
      typeCarte: ['', Validators.required],
      classeVoyage: ['', Validators.required],
      maxInvitationsParJour: [1, [Validators.required, Validators.min(1)]]
    }));
  }

  removeCondition(index: number): void {
    this.conditionsAcces.removeAt(index);
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.conventionForm.invalid) {
      return;
    }

    this.loading = true;

    this.conventionService.updateConvention(this.conventionId, this.conventionForm.value).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/apps/SalonVIP/conventions']);
      },
      error: err => {
        console.error('Erreur mise à jour convention', err);
        this.errorMessage = 'Impossible de mettre à jour la convention.';
        this.loading = false;
      }
    });
  }
}
