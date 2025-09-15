import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SatutVolDTO, TypeVol, VoltestService } from '../../vols/Service/voltest.service';
import { AererportservicetestService } from '../../aereport/Service/aererportservicetest.service';
import { CompagniesServiceTest } from '../../compagnies/Service/compagnies-service-test';
import { AvionServiceTest } from '../../type-avion/Service/avion-service-test';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin, Observable, tap } from 'rxjs';

@Component({
  selector: 'app-vol-form',
  templateUrl: './vol-form.component.html',
  styleUrls: ['./vol-form.component.scss'],
  standalone: false
})
export class VolFormComponent implements OnInit {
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
    { code: TypeVol.J, label: 'J' },
    { code: TypeVol.C, label: 'C' },
    { code: TypeVol.B, label: 'B' },
    { code: TypeVol.G, label: 'G' },
    { code: TypeVol.S, label: 'S' }
  ];

  constructor(
    private fb: FormBuilder,
    private volService: VoltestService,
    private aeroportService: AererportservicetestService,
    private compagnieService: CompagniesServiceTest,
    private avionService: AvionServiceTest,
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
      commentaires: [''],
      typeVol: ['', Validators.required],
      code: ['', Validators.required]
    });

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.volId = +id;

        forkJoin({
          compagnies: this.compagnieService.getAllCompagnies(),
          aeroports: this.aeroportService.getAllAeroports(),
          avions: this.avionService.getAllAvions(),
          vol: this.volService.getSimpleVolDetails(this.volId)
        }).subscribe(({ compagnies, aeroports, avions, vol }) => {
          this.compagnies = compagnies;
          this.aeroports = aeroports;
          this.avions = avions;

          // Patch du formulaire
        this.form.patchValue({
  code: vol.code,
  compagnieId: vol.compagnie?.id || null,
  aeroportDepartId: vol.aeroportDepart?.id || null,
  aeroportArriveeId: vol.aeroportArrivee?.id || null,
  aeroportEscaleId: vol.aeroportEscale?.id || null,
  avionId: vol.avion?.id || null,
  heurePlanifieeDepart: vol.heurePlanifieeDepart,
  heureReelleDepart: vol.heureReelleDepart,
  heurePlanifieeArrivee: vol.heurePlanifieeArrivee,
  heureReelleArrivee: vol.heureReelleArrivee,
  typeVol: vol.typeVol,
  commentaires: vol.commentaires
});

          // Mettre à jour les terminaux dynamiquement
          if (vol.aeroportDepart?.id) {
            this.onDepartAeroportChange({ target: { value: vol.aeroportDepart.id } } as any);
            this.form.patchValue({ terminalDepartId: vol.terminalDepart?.id || null });
          }
          if (vol.aeroportArrivee?.id) {
            this.onArriveeAeroportChange({ target: { value: vol.aeroportArrivee.id } } as any);
            this.form.patchValue({ terminalArriveeId: vol.terminalArrivee?.id || null });
          }
        });
      } else {
        // Mode ajout : juste charger les listes
        forkJoin({
          compagnies: this.compagnieService.getAllCompagnies(),
          aeroports: this.aeroportService.getAllAeroports(),
          avions: this.avionService.getAllAvions()
        }).subscribe(({ compagnies, aeroports, avions }) => {
          this.compagnies = compagnies;
          this.aeroports = aeroports;
          this.avions = avions;
        });
      }
    });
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
    if (this.form.invalid) return;

    const volData = this.form.value;

    if (this.isEditMode) {
      this.volService.updateVol(this.volId, volData).subscribe({
        next: () => {
          alert('Vol modifié avec succès !');
          this.router.navigate(['/apps/volsimple']);
        },
        error: err => console.error('Erreur modification vol :', err)
      });
    } else {
      this.volService.addVol(volData).subscribe({
        next: () => {
          alert('Vol ajouté avec succès !');
          this.router.navigate(['/apps/volsimple']);
        },
        error: err => console.error('Erreur ajout vol :', err)
      });
    }
  }

  resetForm() {
    this.form.reset();
  }
}
