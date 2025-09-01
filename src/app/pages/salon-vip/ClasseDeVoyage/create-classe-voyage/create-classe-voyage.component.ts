import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ClasseVoyageService, ClasseVoyage } from '../Service/ClasseVoyageService';
import { CompagnieAerienneDTO, CompagniesServiceTest } from '../../../compagnies/Service/compagnies-service-test';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-create-classe-voyage',
  templateUrl: './create-classe-voyage.component.html',
  styleUrls: ['./create-classe-voyage.component.scss'],
  standalone:false
})
export class CreateClasseVoyageComponent implements OnInit  {
  classeVoyageForm!: FormGroup;
  compagnies: CompagnieAerienneDTO[] = [];
compagnieId!: number;

  constructor(
    private fb: FormBuilder,
  private route: ActivatedRoute,
        private router: Router,

    private classeVoyageService: ClasseVoyageService,
    private api:CompagniesServiceTest
  ) {}

ngOnInit(): void {
  // Récupérer l'id compagnie depuis la route (ou passer autrement)
  this.route.paramMap.subscribe(params => {
    const id = params.get('id');
    if (id) {
      this.compagnieId = +id;
      
      this.initForm();
    }
  });
}

 initForm() {
  this.classeVoyageForm = this.fb.group({
    nom: ['', Validators.required],
    compagnieId: [this.compagnieId, Validators.required],  // fixé ici
    accesAutorise: [false],
    dureeMaxMinutes: [0],
    maxInvites: [0],
    tarif: [0]

  });
} 

onSubmit(): void {
  if (this.classeVoyageForm.valid) {
    this.classeVoyageService.createClasseVoyage(this.classeVoyageForm.value)
      .subscribe(() => {
        const id = this.classeVoyageForm.value.compagnieId;
        this.router.navigate(['/apps/SalonVIP/ClasseVoyage', id]);
      });
  }
}

  

}



