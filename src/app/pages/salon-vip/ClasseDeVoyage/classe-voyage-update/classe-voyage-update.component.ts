import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ClasseVoyage, ClasseVoyageDto, ClasseVoyageService } from '../Service/ClasseVoyageService';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-classe-voyage-update',
  templateUrl: './classe-voyage-update.component.html',
  styleUrls: ['./classe-voyage-update.component.scss'],
    standalone:false

})
export class ClasseVoyageUpdateComponent implements OnInit{
    classeId!: number;
  classe: ClasseVoyageDto = {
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
    private ClasseService: ClasseVoyageService,
    private cdr:ChangeDetectorRef
  ) {}
   ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.classeId = +idParam;
        this.loadClasseVoyage();
      }
    });
  }
loadClasseVoyage(): void {
  this.isLoading = true;
  this.ClasseService.getClasseVoyageById(this.classeId).subscribe({
    next: (data: ClasseVoyageDto) => {
      this.classe = data;
      this.isLoading = false;
      this.cdr.detectChanges();
    },
    error: () => {
      this.isLoading = false;
      this.errorMessage = 'Erreur lors du chargement de la classe.';
      this.cdr.detectChanges();
    }
  });
}
    onSubmit(): void {
    this.ClasseService.updateClasseVoyage(this.classeId, this.classe).subscribe({
      next: () => {
        alert('Carte mise à jour avec succès');
        this.router.navigate(['/apps/SalonVIP/ClasseVoyage', this.classe.compagnieId]);
      },
      error: () => {
        this.errorMessage = 'Erreur lors de la mise à jour';
      }
    });
  }

  
}




