import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ConventionDto, ConventionService, OrganisationDto } from '../Service/ConventionService';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-conventiondetail',
  templateUrl: './conventiondetail.component.html',
  styleUrls: ['./conventiondetail.component.scss'],
  standalone:false

})
export class ConventiondetailComponent   {
  convention!: OrganisationDto;
  loading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private conventionService: ConventionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadConvention();
  }

  loadConvention(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.conventionService.getConventionById(id).subscribe({
        next: (res) => {
          this.convention = res;
          this.loading = false;

          // Forcer Angular à détecter les changements
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Erreur récupération convention:', err);
          this.errorMessage = 'Impossible de charger la convention.';
          this.loading = false;

          this.cdr.detectChanges();
        }
      });
    } else {
      this.errorMessage = 'ID de convention invalide.';
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  backToList(): void {
    this.router.navigate(['/apps/SalonVIP/conventions']);
  }
}
