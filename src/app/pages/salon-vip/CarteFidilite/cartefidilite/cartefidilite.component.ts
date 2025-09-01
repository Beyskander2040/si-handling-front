import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnInit } from '@angular/core';
import { CarteFidilite, CarteFidiliteService, CompagnieWithCartesDto } from '../Service/CarteFidiliteService';
import { Router, ActivatedRoute } from '@angular/router';
import { Config } from 'datatables.net';
import { CompagniesServiceTest } from 'src/app/pages/compagnies/Service/compagnies-service-test';
import { CompagnieWithClassesDto } from '../../ClasseDeVoyage/Service/ClasseVoyageService';

@Component({
  selector: 'app-cartefidilite',
  templateUrl: './cartefidilite.component.html',
  styleUrls: ['./cartefidilite.component.scss'],
  standalone:false
})
export class CartefidiliteComponent implements   OnInit, AfterViewInit {
 // Appelée quand on clique sur "Détails"
onDetail(id: number): void {
  this.router.navigate(['/apps/SalonVIP/cartefidilite', id]);
}


  newClasse: CarteFidilite = {
    nom: '',
    compagnieId: 0,
    accesAutorise: false,
    dureeMaxMinutes: undefined,
    maxInvites: undefined,
    tarif:undefined
  };

  constructor(private apiService: CarteFidiliteService, 
    private apiService1: CompagniesServiceTest,
    private cdr: ChangeDetectorRef,
    private router: Router, 
    private route: ActivatedRoute,
){ 
   
}
  ngAfterViewInit(): void {
  }
  ngOnInit(): void {
    this.initializeTable();
  }

  datatableConfig: Config = {};

  // Reload emitter inside datatable
  reloadEvent: EventEmitter<boolean> = new EventEmitter();

 initializeTable(): void {
  this.datatableConfig = {
    serverSide: false,

    ajax: (dataTablesParameters: any, callback: (data: any) => void) => {
      this.apiService.getAllCompagniesWithCartes()
        .subscribe((resp: CompagnieWithCartesDto[]) => {

          // Ici on garde 1 ligne par compagnie
          const compagnies = resp.map((c: CompagnieWithCartesDto) => ({
            id: c.compagnieId,
            nom: c.compagnieNom.trim(),
            codeIata: c.compagnieCodeIata,
            logo: c.compagnieLogo,
            classes: c.cartes // On garde la liste complète ici
          }));

          callback({
            data: compagnies,
            recordsTotal: compagnies.length,
            recordsFiltered: compagnies.length
          });
        }, error => {
          console.error('Erreur chargement données', error);
          callback({
            data: [],
            recordsTotal: 0,
            recordsFiltered: 0
          });
        });
    },
    columns: [
      {
        title: 'Compagnie',
        data: null,
        render: (data, type, row) => {
          return `
            <div style="display: flex; align-items: center; gap: 8px;">
              <img class="secure-logo" data-filename="${row.logo}" width="250" height="60" style="object-fit: contain; border-radius: 4px;" alt="${row.nom}" />
              <span>${row.nom}</span>
            </div>
          `;
        }
      },
      { title: 'Code IATA', data: 'codeIata' },
    
    ],

    drawCallback: () => {
      // Charger les logos
      const images = document.querySelectorAll('img.secure-logo');
      images.forEach(img => {
        const filename = img.getAttribute('data-filename');
        if (filename) {
          this.apiService1.getLogo(filename).subscribe(blob => {
            const objectUrl = URL.createObjectURL(blob);
            img.setAttribute('src', objectUrl);
          });
        }
      });
  ;
    }
  };
}



}
