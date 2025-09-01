import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {  AccesSalonRapport, AccesSalonRapportWithTotal, JournaldescompagniesService } from '../Service/journaldescompagnies.service';
import { ActivatedRoute } from '@angular/router';
import { AccesSalonService } from 'src/app/pages/acces-salonvip/Acces-ClasseVoyage/Service/acces-salon.service';


@Component({
  selector: 'app-journal-compagnie-details',
  templateUrl: './journal-compagnie-details.component.html',
  styleUrls: ['./journal-compagnie-details.component.scss'],
  standalone:false
})
export class JournalCompagnieDetailsComponent implements OnInit {
 accesRapport: AccesSalonRapportWithTotal | null = null;

  totalInvites: number = 0;
  totalClasse: number = 0;
  totalFidelite: number = 0;
  montantTotal: number = 0;

  compagnieId!: number;
  today: Date = new Date();

  constructor(
    private route: ActivatedRoute,
    private accesService: JournaldescompagniesService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.compagnieId = +params['id'];
      this.loadAccesParCompagnie();
    });
  }

  loadAccesParCompagnie(): void {
    this.accesService.getAccesParCompagnie(this.compagnieId).subscribe({
      next: (res: AccesSalonRapportWithTotal) => {
        this.accesRapport = res;

        // Réinitialiser les totaux
        this.totalInvites = 0;
        this.totalClasse = 0;
        this.totalFidelite = 0;
        this.montantTotal = 0;

        if (this.accesRapport && this.accesRapport.accesList) {
          this.accesRapport.accesList.forEach(a => {
            // Total des invités
            this.totalInvites += a.nombreInvites ?? 0;

            // Montants par type
            if (a.typeAcces === 'CLASSE') {
              this.totalClasse += a.tarif ?? 0;
            } else if (a.typeAcces === 'FIDELITE') {
              this.totalFidelite += a.tarif ?? 0;
            }

            // Montant total avec invités
            this.montantTotal += (a.tarif ?? 0) * (1 + (a.nombreInvites ?? 0));
          });
        }

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erreur lors du chargement des accès :', err);
      }
    });
  }

}