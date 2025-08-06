import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CompagniesServiceTest } from '../../compagnies/Service/compagnies-service-test';
import { AererportservicetestService } from '../../aereport/Service/aererportservicetest.service';
import { AvionServiceTest } from '../../type-avion/Service/avion-service-test';
import { TypeVol, VoltestService } from '../Service/voltest.service';

@Component({
  selector: 'app-serievol-form',
  templateUrl: './serievol-form.component.html',
  styleUrls: ['./serievol-form.component.scss'],
  standalone: false
})
export class SerievolFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  serieVolId!: number;

  compagnies: any[] = [];
  aeroports: any[] = [];
  avions: any[] = [];

joursSemaineList = [
  { label: 'Lundi', value: 1 },
  { label: 'Mardi', value: 2 },
  { label: 'Mercredi', value: 3 },
  { label: 'Jeudi', value: 4 },
  { label: 'Vendredi', value: 5 },
  { label: 'Samedi', value: 6 },
  { label: 'Dimanche', value: 7 }
];
  // statutOptions = ['ACTIF', 'INACTIF', 'PLANIFIE', 'TERMINE'];
  typeVolOptions = [
    { code: TypeVol.J, label: 'J  ' },
    { code: TypeVol.C, label: 'C ' },
    { code: TypeVol.B, label: 'B ' },
    { code: TypeVol.G, label: 'G ' },
    { code: TypeVol.S, label: 'S ' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private compagnieService: CompagniesServiceTest,
    private aeroportService: AererportservicetestService,
    private avionService: AvionServiceTest,
    private serieVolService:VoltestService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      codeVol: ['', Validators.required],
      compagnieId: [null, Validators.required],
      aeroportDepartId: [null, Validators.required],
      aeroportArriveeId: [null, Validators.required],
      typeAvionId: [null, Validators.required],
      dateDebut: ['', Validators.required],
      dateFin: ['', Validators.required],
      heureDepart: ['', Validators.required],
      heureArrivee: ['', Validators.required],
      joursSemaine: [[]]    ,
      // statut: ['', Validators.required],
      typeVol: ['', Validators.required],
      commentaires: ['']
    });

    this.loadInitialData();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.serieVolId = +id;
      this.serieVolService.getSerieVolDetails(this.serieVolId).subscribe(data => {
        this.form.patchValue(data);
        // this.form.setControl('joursSemaine', this.fb.array(data.joursSemaine || []));
      });
    }
  }

  loadInitialData() {
    this.compagnieService.getAllCompagnies().subscribe(data => (this.compagnies = data));
    this.aeroportService.getAllAeroports().subscribe(data => (this.aeroports = data));
    this.avionService.getAllAvions().subscribe(data => (this.avions = data));
  }

toggleJour(jour: number): void {
  const jours = this.form.value.joursSemaine as number[];
  if (jours.includes(jour)) {
    this.form.patchValue({
      joursSemaine: jours.filter(j => j !== jour)
    });
  } else {
    this.form.patchValue({
      joursSemaine: [...jours, jour]
    });
  }
}
  isJourSelected(jour: number): boolean {
  return this.form.value.joursSemaine.includes(jour);
}

  submit() {
    if (this.form.invalid) return;

    const data = this.form.value;
data.heureDepart = this.ensureSeconds(data.heureDepart);
data.heureArrivee = this.ensureSeconds(data.heureArrivee)
    if (this.isEditMode) {
      this.serieVolService.updateSerieVol(this.serieVolId, data).subscribe(() => {
        alert('Série modifiée');
        this.router.navigate(['/apps/volsimple']);
      });
    } else {
      this.serieVolService.addSerieVol(data).subscribe(() => {
        alert('Série créée');
        this.router.navigate(['/apps/volsimple']);
      });
    }
  }
private ensureSeconds(time: string): string {
  // Ajoute ":00" si l'heure est au format HH:mm
  return time && time.length === 5 ? time + ':00' : time;
}

  resetForm() {
    this.form.reset();
    (this.form.get('joursSemaine') as FormArray).clear();
  }
}
