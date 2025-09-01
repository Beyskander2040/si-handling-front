import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CompagnieAerienneDTO, CompagniesServiceTest } from 'src/app/pages/compagnies/Service/compagnies-service-test';
import { CarteFidiliteDto, CarteFidiliteService } from 'src/app/pages/salon-vip/CarteFidilite/Service/CarteFidiliteService';
import { VolDTO1, VoltestService } from 'src/app/pages/vols/Service/voltest.service';
import { AccesSalonService } from '../../Acces-ClasseVoyage/Service/acces-salon.service';
import { AccescarteService } from '../Service/accescarte.service';
import { MessageDialogComponent } from '../../Acces-ClasseVoyage/message-dialog/message-dialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-validercarte',
  templateUrl: './validercarte.component.html',
  styleUrls: ['./validercarte.component.scss'],
  standalone:false
})
export class ValidercarteComponent implements OnInit  {
   accesForm!: FormGroup;
  successMessage = '';
  errorMessage = '';
  compagnies: CompagnieAerienneDTO[] = [];
  cartes:CarteFidiliteDto [] = [];
  selectedCompagnieId: number | null = null;
  salons: any[] = [];
  volsAujourdhui: VolDTO1[] = [];
 constructor(
    private fb: FormBuilder,
    private acces: AccescarteService,
    private carteService: CarteFidiliteService,
     private service: AccesSalonService, 
     private volservice: VoltestService,
     private compagnieService: CompagniesServiceTest,
     private dialog: MatDialog,
  ) {}
  ngOnInit(): void {
    this.accesForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      referenceVol: ['', Validators.required],
      compagnieId: ['', Validators.required],
      salonId: ['', Validators.required],
      carteFideliteId: ['', Validators.required],
      nombreInvites: [0, Validators.required],
      invites: this.fb.array([])
    });

    // ici tu peux charger tes compagnies comme dans l'autre formulaire
    this.loadCompagnies();
    this.loadSalons();
    this.loadVolsAujourdhui();    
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

    loadSalons(): void {
  this.service.getAllSalons().subscribe({
    next: (data) => {
      this.salons = data;
      console.log("Salons récupérés:", this.salons);
    },
    error: (err) => console.error("Erreur lors de la récupération des salons:", err)
  });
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
  onCompagnieChange(event: Event) {
  const selectElement = event.target as HTMLSelectElement; //  on caste
  const compagnieId = Number(selectElement.value);

  if (compagnieId) {
      this.carteService.getCartesByCompagnie(compagnieId).subscribe({
      next: (cartes) => {
        this.cartes = cartes;
        console.log('Classes chargées pour compagnie', compagnieId, cartes);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des classes', err);
      }
    });
  }
}
  onSubmit() {
    if (this.accesForm.invalid) return;

    this.acces.validerAccesCarte(this.accesForm.value).subscribe({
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
