import { Component, OnInit,ChangeDetectorRef  } from '@angular/core';
import { CarteFidilite, CarteFidiliteDto, CarteFidiliteService } from '../Service/CarteFidiliteService';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-carte-fidilite-update',
  templateUrl: './carte-fidilite-update.component.html',
  styleUrls: ['./carte-fidilite-update.component.scss'],
  standalone:false

})
export class CarteFidiliteUpdateComponent implements OnInit {
    carteId!: number;
  carte: CarteFidiliteDto = {
    id: 0,
    nom: '',
    compagnieId: 0,
    compagnieNom: '',
    compagnielogo: '',
    compagniecodeIata: '',
    accesAutorise: false,
    dureeMaxMinutes: 0,
    maxInvites: 0,
    tarif:0
  };

  isLoading = false;
  errorMessage = '';
  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private carteService: CarteFidiliteService,
    private cdr:ChangeDetectorRef
  ) {}
   ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.carteId = +idParam;
        this.loadCarte();
      }
    });
  }
loadCarte(): void {
  this.isLoading = true;
  this.carteService.geCarteFidiliteById(this.carteId).subscribe({
    next: (data: CarteFidiliteDto) => {
      this.carte = data;
      this.isLoading = false;
      this.cdr.detectChanges(); // 🔹 Force l'UI à se mettre à jour immédiatement
    },
    error: () => {
      this.isLoading = false;
      this.errorMessage = 'Erreur lors du chargement de la carte.';
      this.cdr.detectChanges();
    }
  });
}
    onSubmit(): void {
    this.carteService.updateCartedefidilite(this.carteId, this.carte).subscribe({
      next: () => {
        alert('Carte mise à jour avec succès');
        this.router.navigate(['/apps/SalonVIP/cartefidilite', this.carte.compagnieId]);
      },
      error: () => {
        this.errorMessage = 'Erreur lors de la mise à jour';
      }
    });
  }
}

