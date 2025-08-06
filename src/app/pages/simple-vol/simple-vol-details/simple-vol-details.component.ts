import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SatutVolDTO, VolResponseDto, VoltestService } from '../../vols/Service/voltest.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CompagnieAerienneDTO, CompagniesServiceTest } from '../../compagnies/Service/compagnies-service-test';

@Component({
  selector: 'app-simple-vol-details',
  templateUrl: './simple-vol-details.component.html',
  styleUrls: ['./simple-vol-details.component.scss'],
    standalone:false

})
export class SimpleVolDetailsComponent  implements OnInit {


onDeleteVol(volId?: number) {
  if (volId === undefined) return;

  if (confirm('Êtes-vous sûr de vouloir supprimer ce vol ?')) {
    this.volService.deleteVol(volId).subscribe({
      next: () => {
        alert('Vol supprimé avec succès !');
        this.router.navigate(['/apps/volsimple']); // redirection après suppression
      },
      error: err => {
        console.error('Erreur lors de la suppression', err);
        alert('Erreur lors de la suppression du vol.');
      }
    });
  }
}

getStatutDescription(arg0: SatutVolDTO) {
throw new Error('Method not implemented.');
}
statutVols = SatutVolDTO;
statutEnum = SatutVolDTO;
statutKeys = Object.keys(SatutVolDTO) as (keyof typeof SatutVolDTO)[];
statusMap: Record<SatutVolDTO, { label: string; class: string; icon: string }> = {
  [SatutVolDTO.PLANIFIER]: { label: 'Planifié', class: 'btn-primary', icon: 'fa-clock' },
  [SatutVolDTO.RETARDE]: { label: 'Retardé', class: 'btn-warning', icon: 'fa-hourglass-half' },
  [SatutVolDTO.ANNULER]: { label: 'Annulé', class: 'btn-danger', icon: 'fa-times-circle' },
  [SatutVolDTO.ARRIVER]: { label: 'Arrivé', class: 'btn-success', icon: 'fa-check-circle' },
  [SatutVolDTO.PARTI]: { label: 'Parti', class: 'btn-info', icon: 'fa-plane' }
};
statutEnCoursDeModification: any;
getStatutLabel(statut?: SatutVolDTO): string {
  const labels: Record<SatutVolDTO, string> = {
    [SatutVolDTO.PLANIFIER]: 'Planifié',
    [SatutVolDTO.RETARDE]: 'Retardé',
    [SatutVolDTO.ANNULER]: 'Annulé',
    [SatutVolDTO.ARRIVER]: 'Arrivé',
    [SatutVolDTO.PARTI]: 'Parti'
  };
  return statut ? labels[statut] ?? statut : 'Statut inconnu';
}

goToEdit(volId?: number) {
  if (volId === undefined) return;
  this.router.navigate(['/apps/volsimple/update', volId]);
}

calculateFlightDuration() {
throw new Error('Method not implemented.');
}
  volId!: number;
  vol: VolResponseDto | null = null;
  isLoading = true;
  errorMessage: string | null = null;
  logoUrl: string | null = null;
  Icomagnie: CompagnieAerienneDTO = { id: 0, nom: '',logo:'',codeIata:'',codeIcao:'' ,pays:'',type:'',adresseOperationnelle:'',statut:'',dateCreationSI:'',remarques:'', contacts: [
  {
    nom: '',
    fonction: '',
    email: '',
    telephone: ''
  }
]};    
  constructor(
    private route: ActivatedRoute,
    private volService: VoltestService,
          private apiService: CompagniesServiceTest,
             private cdr: ChangeDetectorRef,
             private router: Router, 
    
  ) {}
  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.volId = +idParam;
      this.loadVolDetails(this.volId);
    } else {
      this.errorMessage = "Identifiant du vol non fourni.";
      this.isLoading = false;
    }

  }

loadVolDetails(id: number): void {
  this.isLoading = true;
  this.volService.getSimpleVolDetails(id).subscribe({
    next: (vol) => {
          vol.dateVol = new Date(vol.dateVol); // ✅ convert string to Date
console.log(typeof vol.dateVol, vol.dateVol); // doit afficher 'object', et une date valide

      this.vol = vol;

      // Ne lance tryLoadLogo que si compagnie existe
      if (vol.compagnie) {
        this.tryLoadLogo(vol.compagnie);
      } else {
        this.logoUrl = null;  // Pas de logo à charger
      }

      this.isLoading = false;
    },
    error: (err) => {
      console.error('Erreur chargement détails vol', err);
      this.isLoading = false;
    }
  });
}

 
tryLoadLogo(compagnie: any): void {
 if (!compagnie || !compagnie.logo) {
    console.warn('Aucun logo défini pour la compagnie', compagnie);
    this.logoUrl = null;
    return;
  }
  console.log('Tentative de chargement du logo:', compagnie.logo);

  this.apiService.getLogo(compagnie.logo).subscribe({
    next: (blob) => {
      const reader = new FileReader();
      reader.onload = () => {
        this.logoUrl = reader.result as string;
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(blob);
    },
    error: (err) => {
      console.error('Erreur lors du chargement du logo', err);
      this.logoUrl = null;
      this.cdr.detectChanges();
    }
  });
}


  changerStatutVol(nouveauStatut: SatutVolDTO): void {
    if (!this.vol?.id) return;

    this.volService.mettreAJourStatutVol(this.vol.id, nouveauStatut).subscribe({
      next: updatedVol  => {
        alert(`Statut mis à jour en ${nouveauStatut}`);
        
        this.ngOnInit(); // recharge les détails du vol
      },
      error: err => {
        console.error('Erreur mise à jour statut :', err);
      }
    });
  }
}
