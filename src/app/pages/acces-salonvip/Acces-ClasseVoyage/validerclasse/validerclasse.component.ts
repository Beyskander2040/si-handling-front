import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CompagnieAerienneDTO, CompagniesServiceTest } from 'src/app/pages/compagnies/Service/compagnies-service-test';
import { ClasseVoyageDto, ClasseVoyageService } from 'src/app/pages/salon-vip/ClasseDeVoyage/Service/ClasseVoyageService';
import { VolDTO1, VoltestService } from 'src/app/pages/vols/Service/voltest.service';
import { AccesSalonService } from '../Service/acces-salon.service';
import { MatDialog } from '@angular/material/dialog';
import { MessageDialogComponent } from '../message-dialog/message-dialog.component';


@Component({
  selector: 'app-validerclasse',
  templateUrl: './validerclasse.component.html',
  styleUrls: ['./validerclasse.component.scss'],
  standalone:false
})
export class ValiderclasseComponent implements OnInit {
  accesForm!: FormGroup;
  successMessage = '';
  errorMessage = '';
compagnies: CompagnieAerienneDTO[] = [];
  classesVoyage: ClasseVoyageDto[] = [];
  selectedCompagnieId: number | null = null;
  salons: any[] = [];
  volsAujourdhui: VolDTO1[] = [];

  constructor(private fb: FormBuilder, private service: AccesSalonService,   private compagnieService: CompagniesServiceTest,
    private classeVoyageService: ClasseVoyageService,private dialog: MatDialog,private volservice: VoltestService) {}


  ngOnInit(): void {
    this.accesForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      referenceVol: ['', Validators.required],
      compagnieId: ['', Validators.required],
      salonId: ['', Validators.required],
      classeId: ['', Validators.required],
      nombreInvites: [0, Validators.required],
      invites: this.fb.array([])
    });
     this.loadCompagnies();
     this.loadSalons();
    this.loadVolsAujourdhui();
  }
   loadVolsAujourdhui(): void {
    this.volservice.getTodayVols().subscribe({
      next: vols => {
        this.volsAujourdhui = vols;
        console.log('Vols aujourd’hui:', vols);
      },
      error: err => console.error('Erreur chargement vols:', err)
    });
  }
  loadCompagnies(): void {
    this.compagnieService.getAllCompagnies().subscribe({
      next: (data) => {
        this.compagnies = data;
        console.log("Compagnies récupérées:", this.compagnies);
      },
      error: (err) => console.error("Erreur lors de la récupération des compagnies:", err)
    });
  }
  loadSalons(): void {
  this.service.getAllSalons().subscribe({
    next: (data) => {
      this.salons = data;
      console.log("Salons récupérés:", this.salons);
    },
    error: (err) => console.error("Erreur lors de la récupération des salons:", err)
  });
}
onCompagnieChange(event: Event) {
  const selectElement = event.target as HTMLSelectElement; // ✅ on caste
  const compagnieId = Number(selectElement.value);

  if (compagnieId) {
    this.classeVoyageService.getClassesByCompagnie(compagnieId).subscribe({
      next: (classes) => {
        this.classesVoyage = classes;
        console.log('Classes chargées pour compagnie', compagnieId, classes);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des classes', err);
      }
    });
  }
}
  get invites() {
    return this.accesForm.get('invites') as FormArray;
  }

  addInvite() {
    this.invites.push(this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['']
    }));
  }

  removeInvite(index: number) {
    this.invites.removeAt(index);
  }

 onSubmit() {
    if (this.accesForm.invalid) return;

    this.service.validerAccesClasse(this.accesForm.value).subscribe({
      next: res => {
        this.dialog.open(MessageDialogComponent, {
          data: {
            title: 'Succès',
            message: 'Accès validé avec succès !'
          }
        });
        this.accesForm.reset();
        this.invites.clear();
      },
      error: err => {
        this.dialog.open(MessageDialogComponent, {
          data: {
            title: 'Erreur',
            message: err.message || 'Une erreur est survenue.'
          }
        });
      }
    });
  }
}
