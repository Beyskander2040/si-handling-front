import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CompagnieAerienneDTO, CompagniesServiceTest } from 'src/app/pages/compagnies/Service/compagnies-service-test';
import { CarteFidiliteService } from '../Service/CarteFidiliteService';

@Component({
  selector: 'app-create-carte-fidilite',
  templateUrl: './create-carte-fidilite.component.html',
  styleUrls: ['./create-carte-fidilite.component.scss'],
  standalone:false

})
export class CreateCarteFidiliteComponent implements OnInit  {
  CarteFidiliteForm!: FormGroup;
  compagnies: CompagnieAerienneDTO[] = [];
compagnieId!: number;

  constructor(
    private fb: FormBuilder,
  private route: ActivatedRoute,
        private router: Router,

    private carteService: CarteFidiliteService,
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
  this.CarteFidiliteForm = this.fb.group({
    nom: ['', Validators.required],
    compagnieId: [this.compagnieId, Validators.required],  // fixé ici
    accesAutorise: [false],
    dureeMaxMinutes: [0],
    maxInvites: [0],
    tarif: [0],


  });
}

onSubmit(): void {
  if (this.CarteFidiliteForm.valid) {
    this.carteService.createCartedefidilite(this.CarteFidiliteForm.value)
      .subscribe(() => {
        const id = this.CarteFidiliteForm.value.compagnieId;
        this.router.navigate(['/apps/SalonVIP/cartefidilite', id]);
      });
  }
}

  

}