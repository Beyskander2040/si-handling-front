import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SatutVolDTO, TypeVol, VoltestService } from '../../vols/Service/voltest.service';
import { AererportservicetestService } from '../../aereport/Service/aererportservicetest.service';
import { CompagniesServiceTest } from '../../compagnies/Service/compagnies-service-test';
import { AvionServiceTest } from '../../type-avion/Service/avion-service-test';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-vol-form',
  templateUrl: './vol-form.component.html',
  styleUrls: ['./vol-form.component.scss'],
  standalone: false
})
export class VolFormComponent implements OnInit {
resetForm() {
throw new Error('Method not implemented.');
}
  volId!: number;
  isEditMode: boolean = false;
 form!: FormGroup;
  compagnies: any[] = [];
  aeroports: any[] = [];
  avions: any[] = [];
  terminauxDepart: any[] = [];
  terminauxArrivee: any[] = [];
 statutVols = SatutVolDTO;
typeVolOptions = [
  { code: TypeVol.J, label: 'J  ' },
  { code: TypeVol.C, label: 'C ' },
  { code: TypeVol.B, label: 'B ' },
  { code: TypeVol.G, label: 'G ' },
  { code: TypeVol.S, label: 'S ' }
];
    constructor(
    private fb: FormBuilder,
    private volService: VoltestService,
    private aeroportService: AererportservicetestService,
    private compagnieService: CompagniesServiceTest,
    private avionService:  AvionServiceTest,
    private router: Router,
    private route: ActivatedRoute
  ) {}
    ngOnInit(): void {
      this.form = this.fb.group({
        compagnieId: [null, Validators.required],
        aeroportDepartId: [null, Validators.required],
        terminalDepartId: [null, Validators.required],
        aeroportArriveeId: [null, Validators.required],
        terminalArriveeId: [null, Validators.required],
        aeroportEscaleId: [null],
        avionId: [null, Validators.required],
        heurePlanifieeDepart: ['', Validators.required],
        heureReelleDepart: ['', Validators.required],
        heurePlanifieeArrivee: ['', Validators.required],
        heureReelleArrivee: ['', Validators.required],
        // statutVol: ['', Validators.required],
        commentaires: [''],
        typeVol: ['', Validators.required],
        code: ['', Validators.required]
    });
  this.loadInitialData();
this.route.paramMap.subscribe(params => {
  const id = params.get('id');
  if (id) {
    this.isEditMode = true;
    this.volId = +id;
    this.volService.getSimpleVolDetails(+id).subscribe(vol => {
      this.form.patchValue(vol);
    });
  }
});

    }
    loadInitialData() {
    this.compagnieService.getAllCompagnies().subscribe(data => this.compagnies = data);
    this.aeroportService.getAllAeroports().subscribe(data => this.aeroports = data);
    this.avionService.getAllAvions().subscribe(data => this.avions = data);
  }
onDepartAeroportChange(event: Event): void {
  const select = event.target as HTMLSelectElement;
  const selectedId = +select.value;
  const selectedAeroport = this.aeroports.find(a => a.id === selectedId);
  this.terminauxDepart = selectedAeroport?.terminaux || [];
}

onArriveeAeroportChange(event: Event): void {
  const select = event.target as HTMLSelectElement;
  const selectedId = +select.value;
  const selectedAeroport = this.aeroports.find(a => a.id === selectedId);
  this.terminauxArrivee = selectedAeroport?.terminaux || [];
}
  
  
submit(): void {
  console.log('Formulaire soumis', this.form.value);
  if (this.form.invalid) return;

  const volData = this.form.value;

  if (this.isEditMode) {
    // Mode modification
    this.volService.updateVol(this.volId, volData).subscribe({
      next: () => {
        alert('Vol modifié avec succès !');
        this.router.navigate(['/apps/volsimple']);
      },
      error: err => {
        console.error('Erreur modification vol :', err);
      }
    });
  } else {
    // Mode ajout
    this.volService.addVol(volData).subscribe({
      next: () => {
        alert('Vol ajouté avec succès !');
        this.router.navigate(['/apps/volsimple']);
      },
      error: err => {
        console.error('Erreur ajout vol :', err);
      }
    });
  }
}


}
