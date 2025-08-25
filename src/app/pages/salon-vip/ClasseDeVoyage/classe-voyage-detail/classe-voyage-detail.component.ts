import { ChangeDetectorRef, Component, EventEmitter, OnInit } from '@angular/core';
import { ClasseVoyageDto, ClasseVoyageService } from '../Service/ClasseVoyageService';
import { ActivatedRoute, Router } from '@angular/router';
import { CompagnieAerienneDTO, CompagniesServiceTest } from '../../../compagnies/Service/compagnies-service-test';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-classe-voyage-detail',
  templateUrl: './classe-voyage-detail.component.html',
  styleUrls: ['./classe-voyage-detail.component.scss'],
  standalone:false
})
export class ClasseVoyageDetailComponent implements OnInit {

  editIcon = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 7L17 11M5 19L6 15L15 6L19 10L10 19L5 19Z" stroke="#6993FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M15 6L19 10" stroke="#6993FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  deleteIcon = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 7V18C6 19.1046 6.89543 20 8 20H16C17.1046 20 18 19.1046 18 18V7M4 7H20M10 11V16M14 11V16M15 7V4C15 3.44772 14.5523 3 14 3H10C9.44772 3 9 3.44772 9 4V7" stroke="#F64E60" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`;

onEdit(classeVoyageId: number) {
  this.router.navigate([
    '/apps/SalonVIP/ClasseVoyage/update',
    classeVoyageId
  ]);
}
goToCreate(classeVoyageId: number) {
  this.router.navigate(['/apps/SalonVIP/create', classeVoyageId]);
}

 

compagnieId!: number;
classesVoyage: ClasseVoyageDto[] = [];
isLoading = false;
errorMessage = '';
compagnieNom!: string;
compagnieLogo: SafeUrl | null = null;

 constructor(
  private route: ActivatedRoute,
  private apiService: ClasseVoyageService,
  private compagnieService: CompagniesServiceTest,
  private sanitizer: DomSanitizer,
      private router: Router, 
 // service pour récupérer les compagnies

private cdr: ChangeDetectorRef
  ) {}
ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    const id = params.get('id');
    if (id) {
      this.compagnieId = +id;
      this.loadCompagnieDetails(this.compagnieId);
      this.loadClassesByCompagnie(this.compagnieId);
    }
  });
}
loadClassesByCompagnie(id: number) {
  this.apiService.getClassesByCompagnie(id).subscribe(classes => {
    this.classesVoyage = classes;
    this.cdr.detectChanges();
  });
}
  loadCompagnieDetails(id: number): void {
    this.compagnieService.getCompagnieById(id).subscribe({
      next: (compagnie) => {
        this.compagnieNom = compagnie.nom.trim();

        if (compagnie.logo) {
          this.loadLogo(compagnie.logo);
        } else {
          this.compagnieLogo = null;
        }

        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des détails de la compagnie.';
        this.cdr.detectChanges();
      }
    });
  }
  loadLogo(filename: string): void {
    this.compagnieService.getLogo(filename).subscribe({
      next: (blob) => {
        // Créer un ObjectURL sécurisé pour afficher l'image
        const objectUrl = URL.createObjectURL(blob);
        this.compagnieLogo = this.sanitizer.bypassSecurityTrustUrl(objectUrl);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erreur lors du chargement du logo', err);
        this.compagnieLogo = null;
        this.cdr.detectChanges();
      }
    });
  }
  onDelete(id: number): void {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette classe ?')) {
    this.apiService.deleteClasseVoyage(id).subscribe({
      next: () => {
        console.log('Suppression réussie');
        this.loadClassesByCompagnie(this.compagnieId);
; 
      },
      error: (err) => console.error('Erreur suppression', err)
    });
  }
}

}