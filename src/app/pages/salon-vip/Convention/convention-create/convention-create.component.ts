import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConventionDto, ConventionService,  } from '../Service/ConventionService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-convention-create',
  templateUrl: './convention-create.component.html',
  styleUrls: ['./convention-create.component.scss'],
  standalone:false
})
export class ConventionCreateComponent implements OnInit  {
conventionForm!: FormGroup;
  loading = false;
  submitted = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private conventionService: ConventionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.conventionForm = this.fb.group({
      reference: ['', Validators.required],
      organisation: ['', Validators.required],
      dateDebut: ['', Validators.required],
      dateFin: ['', Validators.required],
      active: [true],
      conditionsAcces: this.fb.array([
        this.createConditionAcces()
      ])
    });
  }

  // Getter pour accéder facilement au FormArray
  get conditionsAcces(): FormArray {
    return this.conventionForm.get('conditionsAcces') as FormArray;
  }

  // Créer un groupe pour une condition d’accès
  createConditionAcces(): FormGroup {
    return this.fb.group({
      typeCarte: ['', Validators.required],
      classeVoyage: ['', Validators.required],
      maxInvitationsParJour: ['', [Validators.required, Validators.min(1)]]
    });
  }

  // Ajouter une nouvelle condition
  addCondition(): void {
    this.conditionsAcces.push(this.createConditionAcces());
  }

  // Supprimer une condition
  removeCondition(index: number): void {
    this.conditionsAcces.removeAt(index);
  }

  // Getter pour accès rapide aux champs
  get f() {
    return this.conventionForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.conventionForm.invalid) {
      return;
    }

    this.loading = true;

    const newConvention: ConventionDto = this.conventionForm.value;

    this.conventionService.createConvention(newConvention).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/apps/SalonVIP/conventions']); // redirection vers la liste
      },
      error: (err) => {
        console.error('Erreur ajout convention:', err);
        this.errorMessage = 'Impossible de créer la convention.';
        this.loading = false;
      }
    });
  }
}
